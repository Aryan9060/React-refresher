import React from 'react';
import { createRoot } from 'react-dom/client';

let h1 = React.createElement('h1',null, )

let name = 'Aryan';

createRoot(document.getElementById('root')).render(
  <h1 className='title' id='heading'>Welcom to Mobile Dev! {name}</h1>
) 