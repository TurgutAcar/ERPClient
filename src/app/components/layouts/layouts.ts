import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { MainSidebar } from './main-sidebar/main-sidebar';
import { MainFooter } from './main-footer/main-footer';
import { ControlSidebar } from './control-sidebar/control-sidebar';

@Component({
  selector: 'app-layouts',
  standalone:true,
  imports: [RouterOutlet,Navbar,MainSidebar,MainFooter,ControlSidebar],
  templateUrl: './layouts.html',
  styleUrl: './layouts.css'
})
export class Layouts {

}
