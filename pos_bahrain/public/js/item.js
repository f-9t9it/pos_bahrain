frappe.ui.form.on('Item', {
    refresh: async function (frm) {
        // alert("hei")
      await show_prices(frm);
      await hide_storage_location(frm);
      if(!frm.is_new())
      {
        if(frm.doc.has_batch_no == 1)
        {
          check_batch_item_stock(frm.doc.item_code, frm);
        }
      }
    }
  });
  
  async function show_prices(frm) {
    if (frm.doc.__islocal || !frappe.user_roles.includes('Accounts Manager')) {
      return;
    }
    const { item_code } = frm.doc;
    const { message: { selling_price, buying_price } = {} } = await frappe.call({
      method: 'pos_bahrain.api.item.get_standard_prices',
      args: { item_code },
    });
  
    const section = frm.dashboard.add_section(
      `<h5 style="margin-top: 0px;">${__('Standard Prices')}</h5>`
    ).append(`
      <div class="row">
        <div class="col-xs-4 small">
        ${__('Standard Selling')}: ${format_currency(selling_price)}
        </div>
        <div class="col-xs-4 small">
        ${__('Standard Buying')}: ${format_currency(buying_price)}
        </div>
        <div class="col-xs-4 small">
        ${__('Standard Margin')}: ${
      selling_price
        ? (((selling_price - (buying_price || 0)) / selling_price) * 100).toFixed(
            2
          ) + '%'
        : 'N/A'
    }
        </div>
        
      </div>
    <div class="row">

    <div class="col-xs-4 small">
        ${__('Selling Price with VAT')}: ${format_currency(buying_price)}
    </div>
    </div>
    `);
  }
  
  async function hide_storage_location(frm) {
    const use_item_storage_location = await frappe.db.get_single_value('POS Bahrain Settings', 'use_item_storage_location');
    if (!use_item_storage_location) {
      frm.set_df_property('pb_storage_location_sb', 'hidden', 1);
    }
  }
  

function check_batch_item_stock(item_code, frm) {
  frappe.call({
    method: 'pos_bahrain.api.item.get_item_stock',
    args: {
      item_code: item_code
    },
    callback: function (r) {
      if (r.message !== undefined) {
        const stock_qty = r.message;
        if (stock_qty == 0) {
          frm.set_df_property('has_batch_no', 'read_only', 0);
          
        } 
      }
    }
  });
}
