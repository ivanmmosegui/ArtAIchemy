import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeaturesDataService, FeatureContent } from '../../shared/data/features-data.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-feature-section',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './feature-section.component.html',
  styleUrl: './feature-section.component.scss'
})
export class FeatureSectionComponent implements OnInit {
  @Input() featureKey: string = '';
  @Input() visible: boolean = true;
  
  content: FeatureContent = {} as FeatureContent;
  linkText: string = '¡Quiero probar!';
  
  constructor(
    private featuresDataService: FeaturesDataService
  ) {}
  
  ngOnInit() {
    if (this.featureKey) {
      this.content = this.featuresDataService.getFeatureContent(this.featureKey);
    }
  }
}
