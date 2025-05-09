import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeaturesDataService, FeatureContent } from '../../shared/data/features-data.service';
import { ColorPaletteService, GradientPair } from '../../shared/data/color-palette.service';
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
  // textGradient: GradientPair = {} as GradientPair;
  // bgGradient: GradientPair = {} as GradientPair;
  
  constructor(
    private featuresDataService: FeaturesDataService,
    private colorPaletteService: ColorPaletteService
  ) {}
  
  ngOnInit() {
    if (this.featureKey) {
      this.content = this.featuresDataService.getFeatureContent(this.featureKey);
      
      // this.textGradient = this.colorPaletteService.getTextGradient(this.featureKey);
      // this.bgGradient = this.colorPaletteService.getBackgroundGradient(this.featureKey);
    }
  }
}
