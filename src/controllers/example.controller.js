// Example controller - replace with your actual business logic

const getAll = async (req, res, next) => {
  try {
    // Example data - replace with database query
    const examples = [
      { id: 1, name: 'Example 1', description: 'First example' },
      { id: 2, name: 'Example 2', description: 'Second example' }
    ];
    
    res.json({
      success: true,
      data: examples,
      count: examples.length
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Example data - replace with database query
    const example = {
      id: parseInt(id),
      name: `Example ${id}`,
      description: `Example with id ${id}`
    };
    
    res.json({
      success: true,
      data: example
    });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    
    // Validate input
    if (!name || !description) {
      return res.status(400).json({
        success: false,
        error: 'Name and description are required'
      });
    }
    
    // Example response - replace with database insert
    const newExample = {
      id: Date.now(),
      name,
      description,
      createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
      success: true,
      data: newExample,
      message: 'Example created successfully'
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    // Example response - replace with database update
    const updatedExample = {
      id: parseInt(id),
      name: name || `Example ${id}`,
      description: description || `Updated example ${id}`,
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: updatedExample,
      message: 'Example updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Example response - replace with database delete
    res.json({
      success: true,
      message: `Example with id ${id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: deleteById
};

