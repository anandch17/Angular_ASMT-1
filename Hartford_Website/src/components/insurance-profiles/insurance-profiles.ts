import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-insurance-profiles',
  imports: [CommonModule],
  templateUrl: './insurance-profiles.html',
  styleUrl: './insurance-profiles.css',
})
export class InsuranceProfiles {
profiles = [
    { name: 'Auto ', img: 'icon_auto_selected.svg' },
    { name: 'Home ', img: 'icon_bundle_selected.svg' },
    { name: 'Business ', img: 'icon_home_selected.svg' },
    { name: 'Health ', img: 'icon_business_selected.svg' }
  ];
}
