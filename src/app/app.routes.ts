import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  { 
    path: 'tienda', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'anillos', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'collares', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'pulseras', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'aretes', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'relojes', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'dijes', 
    loadComponent: () => import('./components/tienda/tienda.component').then(m => m.TiendaComponent)
  },
  { 
    path: 'producto/:id', 
    loadComponent: () => import('./components/producto/producto.component').then(m => m.ProductoComponent)
  },
  { 
    path: 'carrito', 
    loadComponent: () => import('./components/carrito/carrito.component').then(m => m.CarritoComponent)
  },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'mi-cuenta', 
    loadComponent: () => import('./components/mi-cuenta/mi-cuenta.component').then(m => m.MiCuentaComponent)
  },
  { 
    path: 'sobre-nosotros', 
    loadComponent: () => import('./components/sobre-nosotros/sobre-nosotros.component').then(m => m.SobreNosotrosComponent)
  },
  { 
    path: 'contacto', 
    loadComponent: () => import('./components/contacto/contacto.component').then(m => m.ContactoComponent)
  },
  { 
    path: 'preguntas-frecuentes', 
    loadComponent: () => import('./components/preguntas-frecuentes/preguntas-frecuentes.component').then(m => m.PreguntasFrecuentesComponent)
  },
  { 
    path: 'politicas-devolucion', 
    loadComponent: () => import('./components/politicas-devolucion/politicas-devolucion.component').then(m => m.PoliticasDevolucionComponent)
  },
  { 
    path: '**', 
    redirectTo: ''
  }
];
