import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  @Output() setSelectText = new EventEmitter<string>();
  @Input() showIcone: boolean = false;
  @Input() showbgColor: boolean = false;
  @Input() showBtSearch: boolean = false;
  @Input() textAlignLeft: boolean =  false;

  @Output() myCountEmit = new EventEmitter(); // output Emitter variable

  searchTerms = new Subject<string>();

  constructor() { }

  ngOnInit(): void {
  }

  searchItem(event: any){
    this.setSelectText.emit(event)
  }

  addCount(){
    this.myCountEmit.emit({'click' : true});
  }



}
