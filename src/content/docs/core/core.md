---
title: Electrolyte Core (WIP)
description: Functionality shipped in all versions of electrolyte
---

## ly-on, ly-when?
events      | ly-on, trigger/action/target? | add a --render for templates?\
intervals?  | ly-when, startEvent:endEvent => ...bindings;
**Nothing in a handler here should be re-using data. All data included in a handler should be *new* since everything else about the element can be queried.**

*Related concepts: Events, Commands, Selectors, Syntax, Declarative vs. Imperative*

**Description:**\
...

**Example:**\
`<li ly-on="@dragenter => --swap ~> .list li.active; @dragstart => --activate;">...</li>`

**Arguments**
- `@event`:
- `--command`:
- `trigger`:
- `action`: 
- `target`:
- `=>`:
- `~>`: Perform the left-hand's operation on the match found by right-hand's selector.

**Notes:**
- ...



## ly-bind
*Related concepts: State, Syntax, Declarative vs. Imperitive*

**Description:**\
Create a one/two-way binding OR assignment between a key on a local or global state object, and attributes, element properties, or a new local state symbol.
The consumer of the state receives any changes made to the value.

**Example:**\
`<input type="checkbox" ly-bind="%value <-> $config.darkmode">`

**Arguments & Keywords**
- `expressions`: The comma-separated list of bindings and/or assignments.
- `~`: Prefixes an attribute on this element.
- `%`: Prefixes a property on this element.
- `$`: Prefixes a global state object.
- `_$`: Prefixes a local state object.
- `=`: Indicates a one-time assignment, every time the element connects to the document.
- `<-`: Indicates a one-way binding.
- `<->`: Indicates a two-way binding.

**Notes:**
- Consumers that bind to a state object use the **last-known-good** copy of the object. 
    - If the object cannot be found, it uses the **last-known-good** copy of the *value*. 
    - If no good object or value can be found, it uses the default value from the markup.\
    (e.g. `class="fallback-class"` is used when `~class <- _$missing` fails.)
- Bindings are **last-write-wins** (i.e. the value can desync from what is declared other code overwrites it).
- Local state bindings lik `_$myobj` always resolve to the `closest` match - even if that object currently has an error.
- **Two-way binding may be scrapped.**

**Unresolved:**
- What about conditions and state status? 
- What about boolean attributes?



## ly-mount?
*Related concepts: Rendering, Templates, Hypertext, Selectors*

**Description:**\
...

**Example:**\
`<div class="cart-modal" ly-mount:href="/views/modals/cart-modal"></div>`

**Arguments**
- `closest`: 
- `dom`: 
- `href`: 

**Notes:**
- ...



## ly-spread
spreading   | ly-spread, "_$item <- _$items" or "_$itemIndex <- _$items[]" or "_$itemId <- _$items{}"
*Related concepts: State, Bindings, LyteJson*

**Description:**\
...

**Example:**\
`<template ly-spread="_$item <- _$items">`

**Arguments**
- `...`: ...

**Notes:**
- ...



## ly-if, ly-if-none
*Related concepts: Conditions, Branching*

Render the template element that specifies this attribute if a match is (`ly-if`) or is not (`ly-if-none`) found.\
Example: `<template ly-if-none:dom='[ly-pub*="toast"]'>...</template>`

`closest`: Match using `.closest(...)` on the template that specifies this attribute.

`dom`: Match using `document.querySelector(...)`.

`state`: Check that a global or local state object is set. 

| what about state with pending/error status? keep in mind both a $global and a _$local can have multiple network subs



## ly-pub
teleports   | ly-pub
            | when template should render, instead, send copies of to all `ly-sub` elements containing one or more matching topics
            | space separated strings
            | `ly-pub="toast card-toast"`



## ly-sub
teleports   | ly-sub
            | ly-sub:beforebegin, ly-sub:afterend, ly-sub:innerhtml, ly-sub:outerhtml
            | accept `ly-pub` elements that share one or more topics, placing at the specified location (default to `beforeend`)
            | space separated strings
            | `ly-sub:afterbegin="toast error success"`



## <template>
templates   | *condition, *teleport, spread, bind
