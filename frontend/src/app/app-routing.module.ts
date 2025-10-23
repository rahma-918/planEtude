import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { ForgotPasswordComponent } from './components/auth/forgot-password/forgot-password.component';
import { EcuesListComponent } from './components/auth/ecues-list/ecues-list.component';
import { DescriptifComponent } from './components/auth/descriptif/descriptif.component';
import { ValidationsListComponent } from './components/auth/validations-list/validations-list.component';
import { DescriptifValidationComponent } from './components/auth/descriptif-validation/descriptif-validation.component';
const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'forgotPassword',
    component: ForgotPasswordComponent,
  },
  {
    path: 'ecuesList',
    component: EcuesListComponent,
  },
  {
    path: 'descriptif/:id',
    component: DescriptifComponent,
  },
  {
    path: 'validationsList',
    component: ValidationsListComponent,
  },
  {
    path: 'descriptifValidation/:id',
    component: DescriptifValidationComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
