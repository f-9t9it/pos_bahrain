frappe.ui.form.on('Journal Entry', {
refresh: function(frm) {
    if (frm.doc.docstatus !== 1 && frm.doc.reversal_of) {
        frm.fields.forEach(field => {
        if (field.df && !field.df.original_read_only) {
            frm.set_df_property(field.df.fieldname, 'read_only', 0);
        }
        });
        frm.enable_save();
    }
}

})