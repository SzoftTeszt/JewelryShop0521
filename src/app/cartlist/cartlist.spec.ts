import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cartlist } from './cartlist';

describe('Cartlist', () => {
  let component: Cartlist;
  let fixture: ComponentFixture<Cartlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cartlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cartlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
