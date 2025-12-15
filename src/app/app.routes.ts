import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './pages/contact/contact';
import { Business } from './pages/business/business';
import { Aerospace } from './pages/aerospace/aerospace';
import { Locomotive } from './pages/locomotive/locomotive';
import { Healthcare } from './pages/healthcare/healthcare';
import { Mobility } from './pages/mobility/mobility';
import { Insurance } from './pages/insurance/insurance';

export const routes: Routes = [
  { path: '', component: Home },          // default page
  { path: 'home', component: Home },
  { path: 'business', component: Business },
  { path: 'aerospace', component: Aerospace },
  { path: 'locomotive', component: Locomotive },
  { path: 'healthcare', component: Healthcare },
  { path: 'mobility', component: Mobility },
  { path: 'insurance', component: Insurance },
  
  { path: 'contact', component: Contact }
];
