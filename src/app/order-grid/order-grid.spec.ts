import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { OrderGridComponent } from './order-grid';

describe('OrderGridComponent', () => {
  let component: OrderGridComponent;
  let fixture: ComponentFixture<OrderGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderGridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display table rows based on orderList input', () => {
    const mockOrder = [
      { product: 'Pencil', quantity: 3 },
      { product: 'Eraser', quantity: 2 },
    ];

    component.orderList = mockOrder;
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);

    const firstRowCells = rows[0].queryAll(By.css('td'));
    expect(firstRowCells[1].nativeElement.textContent).toContain('Pencil');
    expect(firstRowCells[2].nativeElement.textContent).toContain('3');
  });

  it('should call speechSynthesis.speak when speakOrder is invoked', () => {
  
    (window as any).SpeechSynthesisUtterance = function (text: string) {
      this.text = text;
    };

    const speakSpy = jasmine.createSpy('speak');
    const cancelSpy = jasmine.createSpy('cancel');

    spyOnProperty(window, 'speechSynthesis', 'get').and.returnValue({
      cancel: cancelSpy,
      speak: speakSpy,
    } as unknown as SpeechSynthesis);

    component.orderList = [{ product: 'Pencil', quantity: 3 }];

    component.speakOrder();

    expect(speakSpy).toHaveBeenCalled();
    const utteranceArg = speakSpy.calls.argsFor(0)[0];
    expect(utteranceArg.text).toContain('Pencil');
    expect(utteranceArg.text).toContain('3');
  });

  it('should not call speechSynthesis if orderList is empty', () => {
    (window as any).SpeechSynthesisUtterance = function (text: string) {
      this.text = text;
    };

    const speakSpy = jasmine.createSpy('speak');
    const cancelSpy = jasmine.createSpy('cancel');

    spyOnProperty(window, 'speechSynthesis', 'get').and.returnValue({
      cancel: cancelSpy,
      speak: speakSpy,
    } as unknown as SpeechSynthesis);

    component.orderList = [];
    component.speakOrder();

    expect(speakSpy).not.toHaveBeenCalled();
  });
});
