import {CanDeactivateFn } from '@angular/router';

export const unsavedChangesGuard: CanDeactivateFn<any> = (component : any) => {

  if(component.hasUnsavedChanges){
    return confirm('You have unsaved changes. Do you want to leave?');
  } 
  return true;
};
