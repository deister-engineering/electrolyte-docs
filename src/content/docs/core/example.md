---
title: Electrolyte Core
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
...

**Syntax:** `ly-bind="attribute, property, ... = state; ..."`\
**Example:** `ly-bind="~data-value, .textContent = $Lyte.cart.subtotal`

**Arguments:**
- `...`: ...

**Notes:**
- ...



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
...

**Syntax:** `ly-render="status, ... : $alias/spreadKey : swapPosition : target"`\
**Example:** `ly-render="allpending, mount :: innerHTML : self"`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### ly-slot 
**Description:**\
...

**Syntax:** `ly-slot="name"`\
**Example:** `ly-slot="items"`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### ly-for
**Description:**\
...

**Syntax:** `ly-for="slotname"`\
**Example:** `ly-for="items"`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### ly-on
**Description:**\
...

**Syntax:** `ly-on="trigger, ... -> actions, ... : targets, ...; ...`\
**Example:** `ly-on="click, --refresh -> --enable, focus : self; dragstart -> elm-dragged : closest .parent;"`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### lyte-page
**Description:**\
...

**Syntax:** `...`\
**Example:** `...`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### Lyte.actions
**Description:**\
...

**Syntax:** `...`\
**Example:** `...`

**Arguments:**
- `...`: ...

**Notes:**
- ...



### Lyte.reducers
**Description:**\
...

**Syntax:** `...`\
**Example:** `...`

**Arguments:**
- `...`: ...

**Notes:**
- ...



