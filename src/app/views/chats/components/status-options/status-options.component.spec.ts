import { StatusOptionsComponent } from './status-options.component';

describe('StatusOptionsComponent', () => {
  let component: StatusOptionsComponent;

  beforeEach(() => {
    component = new StatusOptionsComponent();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should have default currentStatus set to "online"', () => {
    expect(component.currentStatus).toBe('online');
  });

  it('should allow changing currentStatus to other valid values', () => {
    component.currentStatus = 'busy';
    expect(component.currentStatus).toBe('busy');

    component.currentStatus = 'away';
    expect(component.currentStatus).toBe('away');

    component.currentStatus = 'offline';
    expect(component.currentStatus).toBe('offline');
  });

  it('should expose four status options with expected ids, labels and colors', () => {
    const ids = component.statuses.map(s => s.id);
    const labels = component.statuses.map(s => s.label);
    const colors = component.statuses.map(s => s.color);

    expect(component.statuses.length).toBe(4);
    expect(ids).toEqual(['online', 'away', 'busy', 'offline']);
    expect(labels).toEqual(['Online', 'Away', 'Busy', 'Offline']);
    expect(colors).toEqual(['#2ecc71', '#f1c40f', '#e74c3c', '#95a5a6']);
  });

  it('should emit selected status via statusSelected EventEmitter', () => {
    const spy = jest.fn();
    component.statusSelected.subscribe(spy);

    component.statusSelected.emit('away');
    expect(spy).toHaveBeenCalledWith('away');

    component.statusSelected.emit('busy');
    expect(spy).toHaveBeenCalledWith('busy');

    expect(spy).toHaveBeenCalledTimes(2);
  });
});
