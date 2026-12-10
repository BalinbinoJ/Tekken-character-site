import { createFighter, getAllFighters, getFighterById, getFightersByFightingStyle, getFightersByCountry, getFightersByFightingStyleAndCountry, updateFighter, deleteFighter } from '../models/fighter.js';

function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

async function createFighterController(req, res, next) {
  try {
    const { name, fightingStyle, country, description } = req.body;
    if (!name || !fightingStyle || !country || !description) {
      return next(createHttpError(400, 'All fields are required'));
    }
    const fighter = await createFighter(name, fightingStyle, country, description);
    res.status(201).json(fighter);
  } catch (error) {
    next(error);
  }
}

async function getAllFightersController(req, res, next) {
  try {
    const { fightingStyle, country } = req.query;
    const normalizedFightingStyle = typeof fightingStyle === 'string' ? fightingStyle.trim() : '';
    const normalizedCountry = typeof country === 'string' ? country.trim() : '';
    const hasFightingStyle = normalizedFightingStyle !== '';
    const hasCountry = normalizedCountry !== '';
    if (hasFightingStyle && hasCountry) {
      const fighters = await getFightersByFightingStyleAndCountry(normalizedFightingStyle, normalizedCountry);
      res.status(200).json(fighters);
    } else if (hasFightingStyle) {
      const fighters = await getFightersByFightingStyle(normalizedFightingStyle);
      res.status(200).json(fighters);
    } else if (hasCountry) {
      const fighters = await getFightersByCountry(normalizedCountry);
      res.status(200).json(fighters);
    } else {
      let fighters = await getAllFighters();
      res.status(200).json(fighters);
    }
  } catch (error) {
    next(error);
  }
}

async function getFighterByIdController(req, res, next) {
  try {
    const { id } = req.params;
    const fighter = await getFighterById(id);
    if (!fighter) {
      return next(createHttpError(404, 'Fighter not found'));
    }
    res.status(200).json(fighter);
  } catch (error) {
    next(error);
  }
}

async function getFightersByFightingStyleController(req, res, next) {
  try {
    const { fightingStyle } = req.params;
    const fighters = await getFightersByFightingStyle(fightingStyle);
    res.status(200).json(fighters);
  } catch (error) {
    next(error);
  }
}

async function getFightersByCountryController(req, res, next) {
  try {
    const { country } = req.params;
    const fighters = await getFightersByCountry(country);
    res.status(200).json(fighters);
  } catch (error) {
    next(error);
  }
}

async function getFightersByFightingStyleAndCountryController(req, res, next) {
  try {
    const { fightingStyle, country } = req.params;
    const fighters = await getFightersByFightingStyleAndCountry(fightingStyle, country);
    res.status(200).json(fighters);
  } catch (error) {
    next(error);
  }
}

   // res.status(200).json(fighter);

async function updateFighterController(req, res, next) {
  try {
    const { id } = req.params;
    const { name, fightingStyle, country } = req.body;
    const fighter = await updateFighter(id, name, fightingStyle, country);
    if (!fighter) {
      return next(createHttpError(404, 'Fighter not found'));
    }
    res.status(200).json(fighter);
  } catch (error) {
    next(error);
  }
}

async function deleteFighterController(req, res, next) {
  try {
    const { id } = req.params;
    const fighter = await deleteFighter(id);
    if (!fighter) {
      return next(createHttpError(404, 'Fighter not found'));
    }
    res.status(200).json(fighter);
  } catch (error) {
    next(error);
  }
}

export {
  createFighterController,
  getAllFightersController,
  getFighterByIdController,
  getFightersByFightingStyleController,
  getFightersByCountryController,
  getFightersByFightingStyleAndCountryController,
  updateFighterController,
  deleteFighterController
};
