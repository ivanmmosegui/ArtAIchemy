import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortraitAnimationComponent } from './portrait-animation.component';

describe('PortraitAnimationComponent', () => {
  let component: PortraitAnimationComponent;
  let fixture: ComponentFixture<PortraitAnimationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortraitAnimationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortraitAnimationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
