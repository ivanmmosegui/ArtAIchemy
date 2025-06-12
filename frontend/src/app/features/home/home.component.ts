import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeatureSectionComponent } from '../../components/feature-section/feature-section.component';
import { FeaturesDataService } from '../../services/features-data/features-data.service';
import { ScrollTopModule } from 'primeng/scrolltop';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ["./home.component.scss"],
  standalone: true,
  imports: [CommonModule, FeatureSectionComponent, ScrollTopModule, RouterModule]
})
export class HomeComponent implements OnInit {
  @ViewChild('featuresSection') featuresSection!: ElementRef;
  @ViewChild('tabsContainer') tabsContainer!: ElementRef;
  
  activeTabIndex = 0;
  featureKeys: string[] = [];
  
  constructor(
    private featuresDataService: FeaturesDataService,
    private route: ActivatedRoute
  ) {}
  
  ngOnInit() {
    this.featureKeys = this.featuresDataService.getAllFeatures();
    
    // Handle fragment navigation
    this.route.fragment.subscribe(fragment => {
      if (fragment === 'features') {
        setTimeout(() => {
          this.scrollToFeatures();
        }, 100);
      }
    });
  }

  setActiveTab(index: number, event?: Event) {
    this.activeTabIndex = index;
    
    if (event && this.tabsContainer) {
      const button = event.target as HTMLButtonElement;
      button.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest',
        inline: 'center'
      });
    }
  }
  
  scrollToFeatures() {
    const element = document.getElementById('features-section');
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
  
  getFeatureTitle(key: string): string {
    return this.featuresDataService.getFeatureContent(key).title;
  }
}
