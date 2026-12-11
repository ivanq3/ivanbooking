import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { PlaceDetailPage } from './place-detail.page';
import { AuthService } from '../../../auth/auth.service';
import { PlacesService } from '../../places.service';
import { testPlace } from '../../../../test-place';

describe('PlaceDetailPage', () => {
  let component: PlaceDetailPage;
  let fixture: ComponentFixture<PlaceDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlaceDetailPage ],
      imports: [IonicModule.forRoot()],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ placeId: testPlace.id })) } },
        { provide: AuthService, useValue: { userId: of('test-guest') } },
        { provide: PlacesService, useValue: { getPlace: () => of(testPlace) } },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PlaceDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
