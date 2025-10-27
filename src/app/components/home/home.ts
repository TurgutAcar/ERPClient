import { Component } from '@angular/core';
import { Blank } from '../blank/blank';
import { Section } from '../section/section';
import { SharedModule } from '../../modules/shared-module';
import { SwalService } from '../../services/swal.service';

@Component({
  selector: 'app-home',
  imports: [SharedModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private swal:SwalService){
    this.swal.callSwal("Kaydı Sil","Kaydı Silmek istiyor musunuz",()=>{
      alert("silme işlemi başarılı");
    });
  }

}
