export const productDetailsParcel = {
  bootstrap: () => {
    console.log('[Parcel] bootstrap called');
    return Promise.resolve();
  },

  mount: (props: any) => {
    console.log('[Parcel] mount called with props:', props);
    const container = props.domElement;
    const dialog = document.createElement('product-details-dialog');
    dialog.setAttribute('product-id', props.productId);

    dialog.addEventListener('closeDialog', () => {
      console.log('[Parcel] Dialog requested close');
      productDetailsParcel.unmount(props);
    });


    container.appendChild(dialog);
    return Promise.resolve();
  },

  unmount: (props: any) => {
    console.log('[Parcel] unmount called');
    props.domElement.innerHTML = '';
    return Promise.resolve();
  }
};