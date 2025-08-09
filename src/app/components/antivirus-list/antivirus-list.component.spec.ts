import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AntivirusListComponent } from './antivirus-list.component';

describe('AntivirusListComponent', () => {
  let component: AntivirusListComponent;
  let fixture: ComponentFixture<AntivirusListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AntivirusListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AntivirusListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
