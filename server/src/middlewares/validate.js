import Joi from 'joi';

/**
 * Factory that returns an Express middleware which validates req.body
 * against the provided Joi schema.
 *
 * Usage:
 *   router.post('/route', validate(mySchema), controller)
 */
export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const details = error.details.map((d) => d.message);
    return res.status(422).json({ error: 'Validation failed', details });
  }

  req.body = value; // replace with sanitized value
  next();
};
