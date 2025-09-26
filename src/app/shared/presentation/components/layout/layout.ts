import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Cards } from '../../views/cards/cards';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Footer, Cards],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

}