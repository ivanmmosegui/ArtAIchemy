import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NstComponent } from './nst.component';

describe('NstComponent', () => {
  let component: NstComponent;
  let fixture: ComponentFixture<NstComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NstComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NstComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
