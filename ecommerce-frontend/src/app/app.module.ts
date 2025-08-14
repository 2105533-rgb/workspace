import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
    // Add other components here
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
    // Add other modules here
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
