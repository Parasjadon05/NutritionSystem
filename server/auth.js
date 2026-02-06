import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { upsertUser, findUserByGoogleId, getUser } from './userStore.js';
import express from 'express';

const router = express.Router();

export function configurePassport({ GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, CLIENT_URL }) {
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser((id, done) => {
    const user = getUser(id);
    done(null, user || null);
  });

  passport.use(new GoogleStrategy(
    {
      clientID: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      callbackURL: '/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Try to find existing user by google id\n        const existing = findUserByGoogleId(profile.id);
        if (existing) {
          return done(null, existing);
        }
        // create a new user entry with minimal info
        const id = `user_${Date.now()}`;
        const user = {
          id,
          googleId: profile.id,
          displayName: profile.displayName,
          emails: profile.emails,
          photos: profile.photos,
        };
        upsertUser(id, user);
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  ));
}

// Routes
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, redirect to client dashboard
    const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
    res.redirect(`${CLIENT_URL}/dashboard`);
  }
);

router.get('/status', (req, res) => {\n  if (req.user) {\n    res.json({ user: req.user });\n  } else {\n    res.json({ user: null });\n  }\n});\n\n+router.get('/logout', (req, res) => {\n+  req.logout(() => {});\n+  res.json({ ok: true });\n+});\n+\n+export default router;\n+\n*** End Patch"}орошибка_DIALOG_XML_INVALID_SYMBOL этомassistantонии жолу_IGNORE_HOST_PROBLEM_SHIFT_WRONG_JSON_WARNING_AIInterrupted_CONTINUE_EMULATE_JSON_ABORT]])
