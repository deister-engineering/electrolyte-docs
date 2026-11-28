---
title: Inception of Electrolyte
description: wip
---

- `ly-subs="$alias : load, fetch, sse : /api/cart/items;"`
- `ly-bind="~data-value, .textContext : $Lyte.cart.subtotal;"`
- `ly-mount="#view-template, /views/my-tmpl : $export=$alias, $exportTwo=$otherSub"`
- `ly-render="$export.ok, $aaa.404, mount : $export/[itemIndex] : beforebegin : closest [ly-slot='toasts'];"`
- `ly-slot="name"`
- `ly-for="name"`
- `ly-on="click, --refresh : --disable : self;"`
