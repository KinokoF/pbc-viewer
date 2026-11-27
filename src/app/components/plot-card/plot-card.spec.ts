import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlotCard } from './plot-card';

describe('PlotCard', () => {
  let component: PlotCard;
  let fixture: ComponentFixture<PlotCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlotCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PlotCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
