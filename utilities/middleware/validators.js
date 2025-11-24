// Validation middleware
// Author: Reagan Otema

function validateClassification(req, res, next) {
  const name = (req.body.classification_name || '').trim();
  const errors = [];
  if (!name) errors.push('Classification name is required.');
  if (/[^A-Za-z0-9\-_]/.test(name)) errors.push('No spaces or special characters allowed (only letters, numbers, hyphen, underscore).');
  if (name.length < 2) errors.push('Classification name must be at least 2 characters.');
  if (errors.length) {
    req.flash('errors', errors);
    return res.render('inventory/add-classification', { errors, classification_name: name });
  }
  next();
}

function validateInventory(req, res, next) {
  const errors = [];
  const {
    classification_id, inv_make, inv_model, inv_year, inv_price, inv_miles
  } = req.body;

  if (!classification_id) errors.push('Please choose a classification.');
  if (!inv_make || !inv_make.trim()) errors.push('Make is required.');
  if (!inv_model || !inv_model.trim()) errors.push('Model is required.');
  if (!inv_year || !/^\d{4}$/.test(inv_year)) errors.push('Year must be a 4-digit number.');
  if (!inv_price || isNaN(Number(inv_price))) errors.push('Price must be a number.');
  if (!inv_miles || isNaN(Number(inv_miles))) errors.push('Miles must be a number.');

  if (errors.length) {
    req.flash('errors', errors);
    const sticky = {
      classification_id, inv_make, inv_model, inv_year, inv_description: req.body.inv_description, inv_image: req.body.inv_image, inv_thumbnail: req.body.inv_thumbnail, inv_price, inv_miles, inv_color: req.body.inv_color
    };
    const util = require('../utilities');
    util.buildClassificationList(classification_id)
      .then((classificationList) => {
        return res.render('inventory/add-inventory', { errors, sticky, classificationList });
      })
      .catch((err) => next(err));
    return;
  }
  next();
}

module.exports = {
  validateClassification,
  validateInventory
};
