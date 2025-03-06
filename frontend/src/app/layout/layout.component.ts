import { Component, OnInit } from '@angular/core';
import { FooterComponent } from "./footer/footer.component";
import { HeaderComponent } from "./header/header.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  imports: [FooterComponent, HeaderComponent, RouterModule]
})
export class LayoutComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
