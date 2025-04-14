import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SteroscopyComponent } from './steroscopy.component';

describe('SteroscopyComponent', () => {
  let component: SteroscopyComponent;
  let fixture: ComponentFixture<SteroscopyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SteroscopyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SteroscopyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
