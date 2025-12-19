/**
 * Authentication middleware for admin and guest access
 * Validates user mode and ensures proper access control
 */

export const authenticateUser = (req, res, next) => {
  const userMode = req.headers['x-user-mode'] || req.query.userMode
  
  if (!userMode || (userMode !== 'admin' && userMode !== 'guest')) {
    return res.status(401).json({ 
      error: 'Unauthorized: Invalid or missing user mode',
      message: 'Please authenticate to access this resource'
    })
  }
  
  // Attach user mode to request object
  req.userMode = userMode
  next()
}

/**
 * Middleware to restrict access to admin only
 */
export const requireAdmin = (req, res, next) => {
  const userMode = req.headers['x-user-mode'] || req.query.userMode
  
  if (userMode !== 'admin') {
    return res.status(403).json({ 
      error: 'Forbidden: Admin access required',
      message: 'This action requires administrator privileges'
    })
  }
  
  req.userMode = userMode
  next()
}

/**
 * Middleware to restrict access to guest only
 */
export const requireGuest = (req, res, next) => {
  const userMode = req.headers['x-user-mode'] || req.query.userMode
  
  if (userMode !== 'guest') {
    return res.status(403).json({ 
      error: 'Forbidden: Guest access required',
      message: 'This action requires guest mode'
    })
  }
  
  req.userMode = userMode
  next()
}

