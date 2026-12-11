import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { EditOfferPage } from './edit-offer.page';
import { PlacesService } from '../../places.service';
import { testPlace } from '../../../../test-place';

describe('EditOfferPage', () => {
  let component: EditOfferPage;
  let fixture: ComponentFixture<EditOfferPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditOfferPage ],
      imports: [IonicModule.forRoot(), ReactiveFormsModule],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ placeId: testPlace.id })) } },
        { provide: PlacesService, useValue: { getPlace: () => of(testPlace) } },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditOfferPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
