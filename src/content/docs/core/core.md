---
title: Electrolyte Core (WIP)
description: Functionality shipped in all versions of electrolyte
---

## ly-on, ly-when?
*Related: Events, Commands, Selectors, Syntax, Declarative vs. Imperative*

**Description:**\
Declare how elements should handle certain changes by specifying a trigger, action, and target.

**Example:**\
`<li ly-on="@dragenter => --swap ~> .list li.active; @dragstart, @click => --activate;">...</li>`

**Arguments & Syntax**
- `@event`: The name of an event, e.g. `@pointerup`. Allows CustomEvent names.
- `--command`: A CommandEvent `command` name, e.g. `--serialize`, `--togglepopover`. 
- `trigger`: Required. An event or command that triggers the action. Must be followed by `=>`. May be expanded to a comma-separated list of triggers.
- `action`: Required. A command to execute on `target` or an event to dispatch on `target`. May be expended to a comma-separated list of actions.
- `target`: Optional - defaults to `self`. A selector to invoke `action` on.
- `=>`: When the left side's trigger is emitted, invoke the right side's action.
- `~>`: Invoke the left side's action on the first match found by the right side's selector.
- `~~>`: Invoke the left side's action on all matches found by the right side's selector.
- `;`: Mark the end of a handler.

**Notes:**
- `target` may intercept the `action` event or command before it bubbles to the document root where it is processed by Electrolyte's default handler.
- `command` must be an HTML built-in, Electrolyte built-in, or client-authored with `Lyte.createCommand`.
- Any number of handlers can be specified for the same `trigger`.
- The dispatching element is included in `action`'s event payload regardless of whether `action` is an event or a command.

events      | ly-on, trigger/action/target? | add a --render for templates?\
intervals?  | ly-when, startEvent:endEvent => ...bindings;
**Nothing in a handler here should be re-using data. All data included in a handler should be *new* since everything else about the element can be queried.**



## ly-bind
*Related: State, Syntax, Declarative vs. Imperitive*

**Description:**\
Create a one-way binding OR assignment between a key on a local or global state object, and attributes, element properties, or a new local state symbol.
The consumer of the state receives any changes made to the value.

**Example:**\
`<input type="text" name="firstName" ly-bind="%value <- $draft.firstName">...</textarea>`

**Arguments & Keywords**
- `expressions`: The comma-separated list of bindings and/or assignments.
- `~`: Prefixes an attribute on this element.
- `%`: Prefixes a property on this element.
- `$`: Prefixes a global state object.
- `_$`: Prefixes a local state object.
- `=`: Indicates a one-time assignment, every time the element connects to the document.
- `<-`: Indicates a one-way binding.

**Notes:**
- Consumers that bind to a state object use the **last-known-good** copy of the object. 
    - If the object cannot be found, it uses the **last-known-good** copy of the *value*. 
    - If no good object or value can be found, it uses the default value from the markup.\
    (e.g. `class="fallback-class"` is used when `~class <- _$missing` fails.)
- Bindings are **last-write-wins** (i.e. the value can desync from what is declared other code overwrites it).
- Local state bindings lik `_$myobj` always resolve to the `closest` match - even if that object currently has an error.

**Unresolved:**
- What about conditions and state status? 
- What about boolean attributes?



## ly-mount?
*Related: Rendering, Templates, Hypertext, Selectors*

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
*Related: State, Bindings, LyteJson*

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



---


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

---

--submit
--reset
--clear
--swap
--replace
--remove
--refetch
--remount
--scroll
--before/after-begin/end, --inner/outer-HTML
--sort
--push/pop/shift/unshift
--navigate
--go-back
--history-pop
--history-push

Each of the below will have a *set*/unset/toggle variant.
--activate
--enable
--focus
--hide
--visibile

conditions
bindings
actions
targets
triggers
init
page

spread
mount
pubsub

