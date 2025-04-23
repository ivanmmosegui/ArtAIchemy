import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageSelectorWrapperComponent } from './image-selector-wrapper.component';

describe('ImageSelectorWrapperComponent', () => {
  let component: ImageSelectorWrapperComponent;
  let fixture: ComponentFixture<ImageSelectorWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSelectorWrapperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageSelectorWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
