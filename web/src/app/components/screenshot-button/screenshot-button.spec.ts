import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ScreenshotButton } from './screenshot-button'

describe('ScreenshotButton', () => {
  let component: ScreenshotButton
  let fixture: ComponentFixture<ScreenshotButton>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreenshotButton]
    }).compileComponents()

    fixture = TestBed.createComponent(ScreenshotButton)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
