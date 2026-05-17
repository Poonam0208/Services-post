import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostOneComponent } from './shared/component/post-one/post-one.component';
import { PostTwoComponent } from './shared/component/post-two/post-two.component';
import { PostThreeComponent } from './shared/component/post-three/post-three.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { PostFormComponent } from './shared/component/post-form/post-form.component';

@NgModule({
  declarations: [
    AppComponent,
    PostOneComponent,
    PostTwoComponent,
    PostThreeComponent,
    PostFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
