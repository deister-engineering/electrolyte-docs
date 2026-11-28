---
title: Electrolyte Core (OLD)
description: Functionality shipped in all versions of electrolyte
---
### ly-subs
**Description:**\
Specify network protocols, aliases, and URLs to listen for changes to resources and rehydrate a subtree.

**Syntax:** `ly-subs="protocols, ... -> alias = endpoint, ...; ..."`\
**Example:** `ly-subs="load,sse,fetch -> $cart = /cart, $items = /cart/items; rtc -> $chats = /chats;"`\

**Arguments:**
- `protocols` A comma separated list of network protocols. Accepted values include:
    - `load` (default): Fetch all endpoints when the element first connects.
    - `fetch`: React to HTTP responses to the endpoint by updating the aliased state object.
    - `sse`: React to Server-Sent Events that match either `{ url: <endpoint>, data: ... }` or `{ invalidated: [..., <endpoint>] }`.
    - `ws`: React to WebSocket messages that send a payload matching either `{ url: <endpoint>, data: ... }` or `{ invalidated: [..., <endpoint>] }`. A consistent resource schema across protocols is not enforced.
    - `rtc`: React to WebRTC messages that send a payload matching `{ url: <endpoint>, data: ... }` or `{ invalidated: [..., <endpoint>] }`.
- `alias`: A required alias for the endpoint's state object. Must be alphanumerical, unique and start with `$`.
- `endpoint`: A required URL endpoint to subscribe to. All URLs are fetched like `fetch(ORIGIN + <endpoint>);` to avoid XSS risk.

**Notes:**
- `ly-subs` elements all get a `ly-status` attribute managed by Electrolyte, which indicates the status of all subs' state. The four simple values are `ok`, `error`, `pending` (request in-flight), and `idle` (no requests yet).
    - `ly-status` may also be populated by HTTP status codes instead if `Lyte.config.useHttpSubStatus` is set to `true`.
- The state objects that match `endpoints` are exposed to this element's subtree, *exluding* any subtree that sets its own `ly-subs` value.
    - This is to avoid confusion where a deeply nested element consumes state set by a very high-up `ly-subs`.
    - It also helps keep aliases in close proximity to their definition.
- Unknown aliases are inert. If one is detected, a warning is logged.
- Dispatching a `--refresh` on an element that sets `ly-subs` will issue new `GET` requests to each endpoint.
- `ly-subs` is inert when specified by a `<template>` element.



### ly-bind
**Description:**\
Create a reactive binding between element's attributes and properties and state values.

**Syntax:** `ly-bind="~attribute, .property, ... = state; ..."`\
**Example:** `ly-bind="~data-value, .textContent = $Lyte.cart.subtotal; .value = $item.quantity"`

**Arguments:**
- `~attribute` An attribute to set on this element, prefixed with `~`.
- `.property` A property to set on this element, prefixed with `.`. Property names are case sensitive.
- `state`: A path on a state object, starting with an the alias from `ly-subs`, a spread alias, or `$Lyte` for [`Lyte.reducers`](#lytereducers). Keys are separated by `.`, e.g. `$cart.meta.version`.

**Notes:**
- Every target to the left of `=` receives the same value. Use `;` to separate bindings.
- Binding is one way. Editing an element never changes state.
- While the state has no value yet, the element keeps its authored markup - an easy way to specify fallbacks.
- A `null` or empty value removes the attribute, while an `undefined` value preserves the attribute's last value. Property bindings receive `null`. *
- For boolean attributes such as `disabled`, binding `true` adds the attribute and `false` removes it. Other attributes, including `aria-*`, are set to the string form of the value.
- A refresh does not overwrite a form control the user has edited but not submitted. *refresh as in navigation or --refresh?
- To prevent script injection, bindings to `.innerHTML`, `.outerHTML`, `~srcdoc`, `~on*`, `~ly-*` and `javascript:` URLs are ignored and a warning is logged. *



### ly-mount
**Description:**\
Specify a `<template>` to render using the closest `ly-subs` state object, optionally spreading over a resource collection in the state object.

**Syntax:** `ly-mount="sources, ... : exported = alias, ..."`\
**Example:** `ly-mount="#view-template, /views/list : $listItems = $cartItems"`\
(i.e. expect the closest `ly-subs` to set `$items` to and endpoint that returns a list. Render `/views/cart/items` once for every entry in that list, creating an alias, `[itemIndex]`, for the entry's index in the list.)

**Arguments:**
- `source`: Required. An element ID (e.g. `#cart-item`) or URL endpoint that specifies a `<template>` element.
- `alias`: Optional. Either an `ly-subs` endpoint alias or a `Lyte.reducers` alias.
- `spread`: Optional. A key that ends in square brackets (list) or braces (map) with a new alias in between to represent the key's value for the given list/map entry.

**Notes:**
- The `spread` alias is exposed to the subtree, such that a child element may set `ly-state="/api/cart/items/[itemIndex]"`, reusing the example.
- `alias` and `spread` are both optional, but **throws if one but not both are specified.**


### ly-render
**Description:**\
Set on a `<template>` to specify when it renders, what it spreads over, and where the result goes.

**Syntax:** `ly-render="status, ... : $alias.spreadKey : swapPosition : target"`\
**Example:** `ly-render="allpending, mount :: innerHTML : self"`\
(i.e. replace the contents of the `ly-mount` element when it first mounts, and whenever every subscription is pending. Nothing is spread.)

**Arguments:**
- `status`: A comma separated list of conditions. The template renders when **any** of them matches. Accepted values include:
    - `mount`: The `ly-mount` element connects. Helpful for building static components.
    - `idle`, `pending`, `ok`, `error`: The `ly-status` of the closest `ly-subs` element. * I really have no idea what ly-status should look like.
    - `allidle`, `allpending`, `allok`, `allerror`: Every subscription has this status.
    - `$alias.<status>`: One subscription has this status, e.g. `$cart.error`.
    - `$alias.<code>`: One subscription received this HTTP status code, e.g. `$cart.404`.
- `$alias.spreadKey`: Optional. A collection to render each entry, written with a new alias in brackets (list) or braces (map), e.g. `$items.data[item]`. Leave empty to render once.
- `swapPosition`: `innerHTML`, `outerHTML`, `beforebegin`, `afterbegin`, `beforeend`, or `afterend`.
- `target`: `self` (the `ly-mount` element), a CSS selector, or `closest <selector>`.

**Notes:**
- A template without `ly-render` behaves as `ok :: innerHTML : self`.
- In a spread, the new alias refers to the entry's key in the collection, e.g. `$items.[itemIndex]` for the alias `itemIndex`. *
- When status changes, a `statuschanged` custom event is dispatched to the previous target. The target may decide how to handle the stale markup. *
- The target selector is the last argument, so it may contain `:`, as in `li:last-child`.
- `outerHTML` with `self` removes the `ly-mount` element, so it cannot render again.

:::caution[Open questions]
- How is a combined `ly-status` chosen when subscriptions differ? Proposed priority: `error`, `pending`, `idle`, `ok`.
- Appending a new toast for every error conflicts with replacing earlier output. This may need an explicit append mode.
- How are spread entries matched across refreshes: by index, or by a key such as `id`?
:::



### ly-slot 
**Description:**\
Name a placeholder in a template. Content marked with a matching [`ly-for`](#ly-for) is placed inside it. The name can also be used as a render target.

**Syntax:** `ly-slot="name"`\
**Example:**
```html
<template id="card">
    <article>
        <header ly-slot="title">Untitled</header>
        <ul ly-slot="items"></ul>
    </article>
</template>
```

**Arguments:**
- `name`: Required. A name for this placeholder.

**Notes:**
- Slots work in the regular DOM. Shadow DOM is not required.
- A slot's authored children are its fallback content, replaced when matching content exists.
- If a template repeats a name, the first slot receives the content.
- A render target can select a slot, e.g. `closest [ly-slot='toasts']`.



### ly-for
**Description:**\
Assign a child of an `ly-mount` element to a slot in the mounted template.

**Syntax:** `ly-for="slotname"`\
**Example:**
```html
<div ly-mount="#card">
    <h2 ly-for="title">Your cart</h2>
    <li ly-for="items">T-Shirt</li>
    <li ly-for="items">Mug</li>
</div>
```

**Arguments:**
- `slotname`: Required. The `ly-slot` name that receives this element.

**Notes:**
- Only direct children of the `ly-mount` element are assigned.
- Elements that share a name are placed in their original order.
- Elements are moved, not cloned.
- Content without a matching slot is not displayed, but is kept for later renders.

:::caution[Open questions]
- Should there be a default slot for children without `ly-for`?
- Does moved content resolve aliases where it was written or where it lands?
- Children are visible in their original position until the template mounts. Core may need a way to hide them without losing content if scripts fail.
:::



### ly-on
**Description:**\
When an event or command reaches this element, run actions on targets.

**Syntax:** `ly-on="trigger, ... -> action, ... : target, ...; ..."`\
**Example:** `ly-on="click, --refresh -> --enable, --focus : self; dragstart -> elm-dragged : closest .parent;"`

**Arguments:**
- `trigger`: A DOM event name, or a command starting with `--`. Any one of the listed triggers runs the rule.
- `action`: One of:
    - `--command`: Send a command to each target.
    - `event-name`: Dispatch a bubbling custom event from each target.
    - `@get`, `@post`, `@put`, `@patch`, `@delete`: Send a request to each target URL.
    - `@name`: Call a function in [`Lyte.actions`](#lyteactions).
- `target`: `self`, a CSS selector, or `closest <selector>`. Request actions take a same-origin path, e.g. `/api/cart`.

**Built-in commands:**

| Command | Effect on each target |
|---|---|
| `--refresh` | Refetch its `ly-subs` endpoints |
| `--enable`, `--disable` | Remove or add `disabled` |
| `--focus` | Move focus to it |
| `--activate`, `--deactivate` | Add or remove the `active` class |
| `--toggle-active` | Toggle the `active` class |
| `--toggle-hidden` | Toggle the `hidden` attribute |
| `--clear` | Empty a control or `<lyte-list>` |
| `--remove` | Remove it |
| `--swap` | Exchange positions with this element (first target only) |
| `--beforebegin`, `--afterbegin`, `--beforeend`, `--afterend` | Move this element to that position (first target only) |
| `--push`, `--pop`, `--shift`, `--unshift` | Add or remove entries (`<lyte-list>` only) |

**Notes:**
- Markup names behavior and JavaScript defines it. Expressions and inline JavaScript are not supported.
- Actions start in the order written. For multiple targets, each action runs on every target before the next action starts.
- Use `--focus` to move focus. A plain `focus` action only dispatches an event.
- A request from a `<form>` sends its named fields, following native form rules. Otherwise it sends no body.
- When a rule on a `submit` or link `click` sends a request, the browser's default navigation is prevented.
- Commands are delivered as `command` events, so native `<button command="--refresh" commandfor="cart">` works in supporting browsers.
- Unknown commands and actions are inert, and a warning is logged.

:::caution[Open questions]
- What does `--push` or `--unshift` insert? | The invoking ly-on element.
- Should request bodies be JSON or form encoded? How are fieldsets, numbers, and files converted? | The `target` chooses, through a `--serialize` custom command. <form>s react to this by doing form encoding. <lyte-list> and similar structures encode to JSON.
- How is a body source other than the enclosing form selected? | `target`
- Do later actions wait for asynchronous ones? How are success and failure announced?
- `--clear` needs defined behavior for checkboxes, selects, and file inputs.
:::



### lyte-page
**Description:**\
A region of the page whose content follows the URL, for SPA-style navigation. In an MPA it is not needed.

**Syntax:** `<lyte-page route="path" src="view"></lyte-page>`\
**Example:**
```html
<a href="/cart">Cart</a>

<lyte-page route="/" src="/views/home"></lyte-page>
<lyte-page route="/cart" src="/views/cart"></lyte-page>
```

**Arguments:**
- `route`: Required. The URL path for which this page is shown.
- `src`: Optional. A template ID or same-origin URL, as in `ly-mount`. Without it, the element's own children are the page.

**Notes:**
- Ordinary links and back/forward navigation work without extra attributes.
- Pages that don't match the current URL are hidden.
- A page's view is loaded the first time it is shown.
- The server should respond to each route directly, so reloading and sharing links work.

:::caution[Proposal]
This whole section is a guess at the purpose of `lyte-page`. Replace it if you intended something else.
:::



### Lyte.actions
**Description:**\
Register JavaScript functions that `ly-on` can call by name, for behavior that built-in commands can't express.

**Syntax:** `Lyte.actions.name = (context) => { ... }`\
**Example:**
```js
Lyte.actions.copy = async ({ target }) => {
    await navigator.clipboard.writeText(target.textContent);
};
```
```html
<button ly-on="click -> @copy : #coupon">Copy code</button>
<code id="coupon">SAVE10</code>
```

**Arguments:**
- `name`: The name used after `@` in `ly-on`. The built-in request names (`get`, `post`, `put`, `patch`, `delete`) are reserved.
- `context`: An object containing:
    - `event`: The triggering event.
    - `element`: The element with the `ly-on` rule.
    - `target`: The current target element, or URL path.

**Notes:**
- An action is called once per target.
- Return values are not exposed to markup. To announce a result, dispatch an event and handle it with `ly-on`.
- Errors, including rejected promises, are logged and reported as an `ly-error` event on `element`.



### Lyte.reducers
**Description:**\
Derive shared state from one or more resources. Reducer results are available to markup under `$Lyte`.

**Syntax:** `Lyte.reducers.name = { from: [endpoint, ...], reduce: (...states) => value }`\
**Example:**
```js
Lyte.reducers.cart = {
    from: ['/cart/items'],
    reduce: (items) => ({
        subtotal: items.data.reduce((sum, item) => sum + item.lineTotal.amount, 0),
    }),
};
```
```html
<section ly-subs="load, fetch -> $items = /cart/items">
    <data ly-bind="~value, .textContent = $Lyte.cart.subtotal"></data>
</section>
```

**Arguments:**
- `name`: The key under `$Lyte` that holds the result.
- `from`: Required. The endpoints this reducer reads.
- `reduce`: Required. Receives the state of each endpoint, in the order listed in `from`.

**Notes:**
- Reducers must be synchronous and must not modify their inputs or cause side effects.
- A reducer runs when any input changes, once every input has a value.
- Reducers read endpoints only, never other reducers. This keeps the dependency graph flat.
- Reducers do not subscribe or fetch. An `ly-subs` element must provide each endpoint.
- `$Lyte` values are global, so they are not limited to an `ly-subs` subtree.
