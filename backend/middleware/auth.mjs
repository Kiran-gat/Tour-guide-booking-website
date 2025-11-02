import jwt from 'jsonwebtoken'

const auth = (req, res, next) => {
    console.log('Authorization Header:', req.header('Authorization'));

    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access Denied' });

    try {
        const verified = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
        console.log('Verified User:', verified);
        req.user = verified;
        next();
    } catch (err) {
        console.error('JWT Error:', err.message);
        res.status(400).json({ message: 'Invalid Token' });
    }
};



