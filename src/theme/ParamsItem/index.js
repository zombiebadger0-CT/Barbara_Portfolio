// Wraps the OpenAPI plugin's ParamsItem in a list item (<li>).
//
// The plugin places each item directly inside a <ul> as a <div>, which
// breaks list semantics for screen readers (axe rule "list"). This wrapper
// keeps the plugin's component unchanged and adds the missing <li>.
// The .openapi-list-item class (src/css/custom.css) hides the bullet.

import React from 'react';
import Original from '@theme-original/ParamsItem';

export default function ParamsItemWrapper(props) {
  return (
    <li className="openapi-list-item">
      <Original {...props} />
    </li>
  );
}
