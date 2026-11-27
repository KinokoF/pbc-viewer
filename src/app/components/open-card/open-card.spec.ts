import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OpenCard } from './open-card';

describe('OpenCard', () => {
  let component: OpenCard;
  let fixture: ComponentFixture<OpenCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenCard],
    }).compileComponents();

    fixture = TestBed.createComponent(OpenCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
