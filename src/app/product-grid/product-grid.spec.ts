import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductGridComponent } from './product-grid';

describe('ProductGridComponent', () => {
  let component: ProductGridComponent;
  let fixture: ComponentFixture<ProductGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductGridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should add a new row when ADD is clicked with valid data', () => {
    component.rows[0] = { product: 'Pencil', quantity: 2 };
    component.addRow(0);
    expect(component.rows.length).toBe(2);
    expect(component.rows[1].product).toBe('');
    expect(component.rows[1].quantity).toBeNull();
  });

  it('should not add a new row if product or quantity is missing', () => {
    component.rows[0] = { product: 'Pencil', quantity: null };
    component.addRow(0);
    expect(component.rows.length).toBe(1);

    component.rows[0] = { product: '', quantity: 3 };
    component.addRow(0);
    expect(component.rows.length).toBe(1);
  });

  it('should not add more than 8 rows', () => {
    component.rows = Array.from({ length: 8 }, () => ({
      product: 'Pencil',
      quantity: 1,
    }));
    component.addRow(7);
    expect(component.rows.length).toBe(8);
  });

  it('should remove a row if more than one row exists', () => {
    component.rows = [
      { product: 'Pencil', quantity: 2 },
      { product: 'Eraser', quantity: 1 },
    ];
    component.removeRow(0);
    expect(component.rows.length).toBe(1);
    expect(component.rows[0].product).toBe('Eraser');
  });

  it('should reset the only row if there is one', () => {
    component.rows = [{ product: 'Pencil', quantity: 2 }];
    component.removeRow(0);
    expect(component.rows.length).toBe(1);
    expect(component.rows[0].product).toBe('');
    expect(component.rows[0].quantity).toBeNull();
  });

  it('should emit the filled rows when showOrder is called', () => {
    spyOn(component.showOrderEvent, 'emit');
    component.rows = [
      { product: 'Pencil', quantity: 2 },
      { product: '', quantity: null },
    ];
    component.showOrder();
    expect(component.showOrderEvent.emit).toHaveBeenCalledWith([
      { product: 'Pencil', quantity: 2 },
    ]);
  });

  it('should not emit if there are no filled rows', () => {
    spyOn(component.showOrderEvent, 'emit');
    component.rows = [{ product: '', quantity: null }];
    component.showOrder();
    expect(component.showOrderEvent.emit).not.toHaveBeenCalled();
  });
});
