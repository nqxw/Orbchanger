// SPDX-License-Identifier: GPL-3.0-or-later
// Orb Changer, © 2026 sy. Client sided: it changes only what this phone shows.

const bunny = (window as any).bunny;
const { React, ReactNative } = bunny.metro.common;
const RN = ReactNative;
const parts = bunny.metro.common.components;

// Discord's components arrive as lazy proxies. React calls a proxy like a function, which fails ("target is not callable")
// when the real component is a memo/forwardRef object, or is missing. Each one is therefore unwrapped when first drawn,
// and swapped for a plain React Native stand-in if it can't be used.
const unwrap = (c: any, depth = 0): any => {
    if (!c || depth > 4) return null;
    if (typeof c === "string") return c;
    const tag = c.$$typeof;
    if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
    const name = String(tag?.description ?? tag);
    if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
    if (name.includes("memo")) { const inner = unwrap(c.type, depth + 1); return inner ? React.memo(inner, c.compare) : null; }
    return null;
};
const resolved: Record<string, any> = {};
function part(name: string, fallback: any): any {
    if (name in resolved) return resolved[name];
    let real: any = null;
    try { real = unwrap(parts?.[name]); } catch (e) { vendetta.logger.warn?.(`CustomRPC: ${name} unavailable`, e); }
    return resolved[name] = real ?? fallback;
}
const fbText = (p: any) => <RN.Text style={{ color: "#dbdee1", fontSize: p.variant?.startsWith?.("heading") ? 20 : 14, fontWeight: p.variant?.includes?.("bold") || p.variant?.includes?.("semibold") ? "600" : "400" }} selectable={p.selectable}>{p.children}</RN.Text>;
const fbStack = (p: any) => <RN.View style={{ gap: p.spacing ?? 8 }}>{p.children}</RN.View>;
const fbGroup = (p: any) => <RN.View style={{ marginVertical: 8 }}>
    {p.title ? <RN.Text style={{ color: "#949ba4", fontSize: 12, marginBottom: 4, marginHorizontal: 16 }}>{p.title}</RN.Text> : null}
    {p.children}
</RN.View>;
const fbRow = (p: any) => <RN.Pressable onPress={p.onPress} style={{ padding: 14 }}>
    <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
    {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
</RN.Pressable>;
const fbSwitch = (p: any) => <RN.View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <RN.View style={{ flex: 1, paddingRight: 8 }}>
        <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
        {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
    </RN.View>
    <RN.Switch value={!!p.value} onValueChange={p.onValueChange} />
</RN.View>;
const fbInput = (p: any) => <RN.TextInput value={p.value} onChangeText={p.onChange} style={{ color: "#f2f3f5", backgroundColor: "#1e1f22", borderRadius: 8, padding: 10 }} placeholderTextColor="#949ba4" autoCapitalize="none" autoCorrect={false} />;

// Each wrapper picks the real component the first time it is drawn, so a failure never reaches React as a broken element type
function wrap(name: string, fallback: any) {
    const Wrapped = (props: any) => { const C = part(name, fallback); return <C {...props} />; };
    (Wrapped as any).displayName = `CustomRpc${name}`;
    return Wrapped;
}
const Text: any = wrap("Text", fbText);
const Stack: any = wrap("Stack", fbStack);
const TableRowGroup: any = wrap("TableRowGroup", fbGroup);
const TableRow: any = wrap("TableRow", fbRow);
const TableSwitchRow: any = wrap("TableSwitchRow", fbSwitch);
const TextInput: any = wrap("TextInput", fbInput);

function Choice({ title, value, options, onPick }: { title: string; value: string; options: string[][]; onPick: (value: string) => void; }) {
    const [open, setOpen] = React.useState(false);
    const chosen = options.find(([v]) => v === value)?.[1];
    return <TableRowGroup title={title}>
        <TableRow label={chosen ?? title} subLabel={open ? "Tap to close" : "Tap to change"} onPress={() => setOpen(!open)} />
        {open && options.map(([v, label]) => <TableRow key={v} label={label} onPress={() => { onPick(v); setOpen(false); }} />)}
    </TableRowGroup>;
}


// ---------------------------------------------------------------------------------------------------------------------
// What is saved: whether it is on, and the amount as digits (text, so a long number is never rounded while it's typed)
// ---------------------------------------------------------------------------------------------------------------------
const store: { on?: boolean; amount?: string; } = vendetta.plugin.storage;
const MAX_DIGITS = 15;

const digits = (value: unknown) => String(value ?? "").replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, MAX_DIGITS);
const shownAmount = () => Number(digits(store.amount) || "0");
const nice = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// ---------------------------------------------------------------------------------------------------------------------
// Finding and replacing the balance. The orbs store keeps the balance, and the screens that draw it read it from there
// ---------------------------------------------------------------------------------------------------------------------
const { after } = bunny.api.patcher;
const findStore = () => { try { return bunny.metro.findByStoreName("VirtualCurrencyStore"); } catch { return undefined; } };

/** Setting this to true reads the real balance instead of the custom one */
let real = false;
const undo: (() => void)[] = [];
const patched: string[] = [];
let notes: string[] = [];

/** The custom amount in the same shape as the value it replaces: a number, or an object holding the number */
function swap(original: unknown): unknown {
    if (real || !store.on) return original;
    const amount = shownAmount();
    if (original == null || typeof original === "number" || typeof original === "string") return amount;
    if (typeof original === "object") {
        const copy: any = Array.isArray(original) ? [...original] : { ...(original as object) };
        let changed = false;
        for (const key of ["balance", "amount", "orbs", "current_balance", "currentBalance", "value"]) {
            if (typeof copy[key] === "number") { copy[key] = amount; changed = true; }
            else if (copy[key] && typeof copy[key] === "object") { copy[key] = swap(copy[key]); changed = true; }
        }
        return changed ? copy : original;
    }
    return original;
}

function install() {
    uninstall();
    notes = [];
    const target = findStore();
    if (!target) { notes.push("Discord's orbs store wasn't found, so nothing can be changed here."); return; }

    // Every method that reads the balance, on the store and on the class it was made from
    const names = new Set<string>();
    for (let o = target; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
        for (const name of Object.getOwnPropertyNames(o)) {
            if (/balance/i.test(name) && !/^(handle|reset|_|set|fetch|update|on)/i.test(name)) {
                const d = Object.getOwnPropertyDescriptor(o, name);
                if (typeof d?.value === "function") names.add(name);
            }
        }
    }
    for (const name of names) {
        try {
            undo.push(after(name, target, (_args: unknown[], result: unknown) => swap(result)));
            patched.push(name);
        } catch (e) { notes.push(`${name} couldn't be changed: ${String((e as Error)?.message ?? e)}`); }
    }

    // The balance kept as a value on the store, which the screens may read without calling a method
    try {
        const name = "balance";
        let found: PropertyDescriptor | undefined, ownProp: PropertyDescriptor | undefined;
        for (let o = target; o && o !== Object.prototype && !found; o = Object.getPrototypeOf(o)) found = Object.getOwnPropertyDescriptor(o, name);
        ownProp = Object.getOwnPropertyDescriptor(target, name);
        if (found && !(ownProp && ownProp.configurable === false)) {
            let held = found.value;
            const read = () => found!.get ? found!.get.call(target) : held;
            Object.defineProperty(target, name, {
                configurable: true, enumerable: found.enumerable ?? true,
                get: () => swap(read()),
                set: (v: unknown) => { if (found!.set) found!.set.call(target, v); else held = v; },
            });
            undo.push(() => {
                try {
                    if (ownProp) Object.defineProperty(target, name, ownProp.get || ownProp.set ? ownProp : { ...ownProp, value: held });
                    else delete target[name];
                } catch { /* nothing to put back */ }
            });
            patched.push(name);
        }
    } catch (e) { notes.push(`balance couldn't be changed: ${String((e as Error)?.message ?? e)}`); }

    // The balance as the server sends it, for screens that fetch it themselves
    try {
        const rest = bunny.metro.findByProps("getAPIBaseURL", "get");
        if (rest) {
            undo.push(after("get", rest, (args: any[], promise: any) => {
                const url = String(typeof args?.[0] === "string" ? args[0] : args?.[0]?.url ?? "");
                if (!/virtual-currency\/balance/.test(url) || !promise?.then) return promise;
                return promise.then((response: any) => {
                    try { if (response?.body && !real && store.on) response.body = swap(response.body); } catch { /* the real answer stays */ }
                    return response;
                });
            }));
            patched.push("the balance request");
        }
    } catch (e) { notes.push(`The balance request couldn't be changed: ${String((e as Error)?.message ?? e)}`); }

    if (!patched.length) notes.push("The store has no balance to change. Discord may have renamed it.");
    redraw();
}

function uninstall() {
    while (undo.length) { try { undo.pop()!(); } catch { /* already gone */ } }
    patched.length = 0;
    redraw();
}

/** Tells the screens that read the balance to read it again */
function redraw() {
    try { findStore()?.emitChange?.(); } catch { /* nothing to redraw */ }
}

/** What Discord holds for the balance, read with the custom amount switched off */
function realBalance(): string {
    const target = findStore();
    if (!target) return "not found";
    real = true;
    try {
        for (const name of ["getCurrentBalance", "getBalance", "balance"]) {
            const v = typeof target[name] === "function" ? target[name]() : target[name];
            if (v == null) continue;
            if (typeof v === "number") return nice(v);
            const inner = v.balance ?? v.amount ?? v.orbs;
            if (typeof inner === "number") return nice(inner);
        }
        return "not loaded yet (open your profile once)";
    } catch (e) {
        return `couldn't be read: ${String((e as Error)?.message ?? e)}`;
    } finally {
        real = false;
    }
}

const AMOUNTS = [["0", "0"], ["100", "100"], ["1000", "1,000"], ["10000", "10,000"], ["100000", "100,000"], ["1000000", "1,000,000"], ["999999999", "999,999,999"]];

/** A box that keeps what is typed and only lets digits in */
function AmountField({ value, onChange }: { value: string; onChange: (v: string) => void; }) {
    const [text, setText] = React.useState(value);
    const mine = React.useRef(value);
    React.useEffect(() => { if (value !== mine.current) { mine.current = value; setText(value); } }, [value]);
    return <Stack spacing={4}>
        <Text variant="text-sm/semibold">Orbs to show (digits only, up to {MAX_DIGITS})</Text>
        <TextInput value={text} onChange={(v: string) => { const next = digits(v); mine.current = next; setText(next); onChange(next); }} />
        <RN.Pressable accessibilityRole="button" accessibilityLabel="Clear the amount" disabled={!text} hitSlop={8}
            onPress={() => { mine.current = ""; setText(""); onChange(""); }}
            style={{ alignSelf: "flex-start", paddingVertical: 4, paddingHorizontal: 12, borderRadius: 6, backgroundColor: "#4e5058", opacity: text ? 1 : 0.4 }}>
            <RN.Text style={{ color: "#f2f3f5", fontSize: 13, fontWeight: "600" }}>Clear</RN.Text>
        </RN.Pressable>
    </Stack>;
}

function Settings() {
    vendetta.storage.useProxy(store);
    const [, again] = React.useState(0);
    const refresh = () => { redraw(); again(n => n + 1); };
    const amount = digits(store.amount);
    return <RN.ScrollView contentContainerStyle={{ padding: 16 }}>
        <Stack spacing={16}>
            <TableRowGroup title="Orb Changer · build 2026-12-17 a">
                <TableSwitchRow label="Show a custom orb amount" subLabel="Only you see it. Your real balance doesn't change, and the shop still checks your real orbs." value={!!store.on} onValueChange={(v: boolean) => { store.on = v; refresh(); }} />
            </TableRowGroup>
            <AmountField value={amount} onChange={v => { store.amount = v; refresh(); }} />
            <Choice title="Quick amounts" value={amount} options={AMOUNTS} onPick={v => { store.amount = v; refresh(); }} />
            <TableRowGroup title="What Discord shows now">
                <TableRow label={`Custom amount: ${store.on ? nice(shownAmount()) : "off"}`} />
                <TableRow label={`Real balance: ${realBalance()}`} />
                <TableRow label={patched.length ? `Changing: ${patched.join(", ")}` : "Nothing is being changed yet"} subLabel={notes.join(" ") || undefined} />
                <TableRow label="Check again" subLabel="Looks for Discord's orbs store again and redraws the balance" onPress={() => { install(); refresh(); }} />
            </TableRowGroup>
        </Stack>
    </RN.ScrollView>;
}

const ReactComponent: any = React.Component;
class Guard extends ReactComponent {
    state = { error: null as any };
    static getDerivedStateFromError(error: any) { return { error }; }
    render() {
        const { error } = (this as any).state;
        if (!error) return (this as any).props.children;
        const text = `${error?.name ?? "Error"}: ${error?.message ?? error}\n\n${String(error?.stack ?? "").split("\n").slice(0, 12).join("\n")}`;
        return <RN.ScrollView contentContainerStyle={{ padding: 16 }}>
            <Stack spacing={12}>
                <Text variant="heading-lg/bold">Orb Changer's settings hit a problem</Text>
                <Text variant="text-sm/medium" selectable={true}>{text}</Text>
                <TableRowGroup title="Try this">
                    <TableRow label="Open the settings again" onPress={() => (this as any).setState({ error: null })} />
                </TableRowGroup>
            </Stack>
        </RN.ScrollView>;
    }
}

export default {
    onLoad() {
        if (store.on === undefined) store.on = true;
        if (store.amount === undefined) store.amount = "1000";
        try { install(); } catch (e) { vendetta.logger.error("Orb Changer couldn't start", e); }
    },
    onUnload() {
        try { uninstall(); } catch (e) { vendetta.logger.error("Orb Changer couldn't stop", e); }
    },
    settings: () => { const View: any = Guard; return <View><Settings /></View>; },
};
