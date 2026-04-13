import { useState } from "react";

const ROWS = 6;
const COLS = 7;

const DEFAULT_FONT = {
  "א": [[0,0,1,1,0,0,0],[0,1,1,1,0,0,0],[1,1,0,1,1,0,0],[1,0,0,0,1,1,0],[0,0,0,0,0,1,0],[0,0,0,0,1,1,0]],
  "ב": [[1,1,1,1,1,1,0],[1,1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "ג": [[1,1,1,1,1,0,0],[1,1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "ד": [[1,1,1,1,1,1,0],[1,1,0,0,0,1,0],[0,0,0,0,0,1,0],[0,0,0,0,0,1,0],[0,0,0,0,0,1,0],[0,0,0,0,0,1,0]],
  "ה": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "ו": [[1,1,1,0,0,0,0],[0,1,1,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0]],
  "ז": [[1,1,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0]],
  "ח": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "ט": [[0,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,0,0],[1,0,0,1,0,0,0]],
  "י": [[0,1,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
  "כ": [[1,1,1,1,1,1,0],[1,1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "ך": [[1,1,1,1,0,0,0],[1,1,0,1,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0]],
  "ל": [[0,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,0,1,0,0],[0,0,0,1,1,0,0],[0,0,1,1,0,0,0],[0,1,1,0,0,0,0]],
  "מ": [[1,1,1,1,1,1,0],[1,1,0,1,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,0,0],[1,0,0,1,0,0,0]],
  "ם": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "נ": [[1,1,1,1,1,0,0],[1,1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "ן": [[1,1,1,0,0,0,0],[0,1,1,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0]],
  "ס": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "ע": [[1,1,0,0,1,1,0],[1,1,0,0,1,1,0],[0,1,0,0,1,0,0],[0,1,0,1,0,0,0],[0,1,1,1,0,0,0],[0,0,1,0,0,0,0]],
  "פ": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,1,0,0],[1,0,0,1,0,0,0],[1,1,1,0,0,0,0],[1,0,0,0,0,0,0]],
  "ף": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,1,0,0],[1,0,0,1,0,0,0],[1,1,1,0,0,0,0],[0,1,0,0,0,0,0]],
  "צ": [[0,1,1,0,1,1,0],[0,1,1,0,1,1,0],[0,1,0,0,0,1,0],[0,1,0,0,0,1,0],[1,1,1,1,1,0,0],[0,0,0,1,1,0,0]],
  "ץ": [[0,1,1,0,1,1,0],[0,1,1,0,1,1,0],[0,1,0,0,0,1,0],[1,1,0,0,0,1,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0]],
  "ק": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,0,0],[1,0,0,1,0,0,0]],
  "ר": [[1,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0]],
  "ש": [[1,0,1,0,1,1,0],[1,0,1,0,1,1,0],[1,0,1,0,1,0,0],[1,1,1,1,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0]],
  "ת": [[1,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,0,1,0]],
  "A": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,1,1,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "B": [[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,1,1,1,0,0],[1,0,0,0,0,1,0],[1,0,0,0,1,1,0]],
  "C": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,0,0,1,1,0]],
  "D": [[1,1,1,1,0,0,0],[1,0,0,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,1,0],[1,0,0,1,1,0,0]],
  "E": [[1,1,1,1,1,1,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,1,1,1,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "F": [[1,1,1,1,1,1,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,1,1,1,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "G": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,0,0],[1,0,0,1,1,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "H": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,1,1,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "I": [[0,1,1,1,1,1,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0]],
  "J": [[0,0,1,1,1,1,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[1,0,0,0,1,0,0],[1,0,0,0,1,0,0]],
  "K": [[1,0,0,0,1,1,0],[1,0,0,1,1,0,0],[1,0,1,1,0,0,0],[1,1,1,0,0,0,0],[1,0,1,1,0,0,0],[1,0,0,1,1,0,0]],
  "L": [[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "M": [[1,1,0,0,1,1,0],[1,1,1,1,1,1,0],[1,0,1,1,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "N": [[1,1,0,0,0,1,0],[1,1,0,0,0,1,0],[1,1,1,0,0,1,0],[1,0,1,1,0,1,0],[1,0,0,1,1,1,0],[1,0,0,0,1,1,0]],
  "O": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "P": [[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,1,1,1,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "Q": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,1,0,0,1,0],[1,1,0,1,1,1,0]],
  "R": [[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,1,1,1,0,0],[1,0,1,0,0,0,0],[1,0,0,1,1,0,0]],
  "S": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,0,0],[0,1,1,1,1,0,0],[0,0,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "T": [[1,1,1,1,1,1,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0]],
  "U": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "V": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[0,1,0,0,1,0,0],[0,1,0,0,1,0,0]],
  "W": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,1,1,0,1,0],[1,0,1,1,0,1,0],[1,1,1,1,1,1,0]],
  "X": [[1,1,0,0,1,1,0],[0,1,0,0,1,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,1,0,0,1,0,0]],
  "Y": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[0,1,0,0,1,0,0],[0,0,1,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0]],
  "Z": [[1,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,1,1,0,0],[0,0,1,1,0,0,0],[0,1,1,0,0,0,0],[1,1,0,0,0,0,0]],
  "a": [[0,1,1,1,1,0,0],[0,0,0,0,1,1,0],[0,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,1,0]],
  "b": [[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,1,0]],
  "c": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,0,0,1,1,0],[0,1,1,1,1,0,0]],
  "d": [[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "e": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,1,1,1,1,1,0],[1,0,0,0,0,0,0],[1,1,0,0,1,0,0],[0,1,1,1,1,0,0]],
  "f": [[0,0,1,1,1,0,0],[0,1,1,0,0,0,0],[1,1,1,1,1,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0]],
  "g": [[0,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,1,0],[0,0,0,0,1,1,0]],
  "h": [[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "i": [[0,0,1,0,0,0,0],[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0]],
  "j": [[0,0,0,1,0,0,0],[0,0,0,0,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[0,0,0,1,0,0,0],[1,0,0,1,0,0,0]],
  "k": [[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,1,1,0,0],[1,0,1,1,0,0,0],[1,1,1,0,0,0,0],[1,0,1,1,0,0,0]],
  "l": [[0,1,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0]],
  "m": [[1,1,0,1,1,0,0],[1,1,1,1,1,1,0],[1,0,1,0,1,1,0],[1,0,1,0,0,1,0],[1,0,1,0,0,1,0],[1,0,1,0,0,1,0]],
  "n": [[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0]],
  "o": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,0,0]],
  "p": [[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,0,0,0,0,1,0],[1,0,0,0,1,1,0],[1,1,1,1,1,0,0],[1,0,0,0,0,0,0]],
  "q": [[0,1,1,1,1,1,0],[1,1,0,0,1,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,1,0],[0,0,0,0,0,1,0]],
  "r": [[1,0,1,1,1,0,0],[1,1,1,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0]],
  "s": [[0,1,1,1,1,0,0],[1,1,0,0,0,0,0],[0,1,1,1,0,0,0],[0,0,0,1,1,0,0],[1,1,0,0,1,1,0],[0,1,1,1,1,0,0]],
  "t": [[0,1,0,0,0,0,0],[1,1,1,1,1,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,1,0,0]],
  "u": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,1,0]],
  "v": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[0,1,0,0,1,0,0],[0,1,0,0,1,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0]],
  "w": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,0,1,1,0,1,0],[1,0,1,1,0,1,0],[1,1,1,1,1,1,0],[1,1,0,0,1,1,0]],
  "x": [[1,1,0,0,1,1,0],[0,1,0,0,1,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,1,0,0,1,0,0],[1,1,0,0,1,1,0]],
  "y": [[1,0,0,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,1,0],[0,0,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "z": [[1,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,1,1,0,0],[0,0,1,1,0,0,0],[0,1,1,0,0,0,0],[1,1,1,1,1,1,0]],
  "0": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,1,0,1,0],[1,0,1,0,0,1,0],[1,0,0,0,0,1,0],[1,1,0,0,1,1,0]],
  "1": [[0,0,1,1,0,0,0],[0,1,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0]],
  "2": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[0,0,0,0,1,1,0],[0,0,0,1,1,0,0],[0,0,1,1,0,0,0],[0,1,1,0,0,0,0]],
  "3": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[0,0,0,0,1,1,0],[0,0,1,1,1,0,0],[0,0,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "4": [[0,0,0,1,1,0,0],[0,0,1,1,1,0,0],[0,1,0,1,1,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,1,0],[0,0,0,1,1,0,0]],
  "5": [[1,1,1,1,1,1,0],[1,1,0,0,0,0,0],[1,1,1,1,1,0,0],[0,0,0,0,1,1,0],[0,0,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "6": [[0,1,1,1,1,0,0],[1,1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,1,1,1,1,0,0],[1,0,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "7": [[1,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,1,1,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0]],
  "8": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,1,0,0,1,1,0],[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,1,0,0,1,1,0]],
  "9": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[1,0,0,0,1,1,0],[0,1,1,1,1,1,0],[0,0,0,0,1,1,0],[0,0,0,0,1,1,0]],
  "!": [[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,1,1,0,0,0],[0,0,0,0,0,0,0]],
  "?": [[0,1,1,1,1,0,0],[1,1,0,0,1,1,0],[0,0,0,0,1,1,0],[0,0,0,1,1,0,0],[0,0,0,1,0,0,0],[0,0,0,0,0,0,0]],
  ".": [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,1,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
  ",": [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,0,0,0,0],[0,0,1,0,0,0,0],[0,1,0,0,0,0,0],[0,0,0,0,0,0,0]],
};

const HEBREW_LETTERS = ["א","ב","ג","ד","ה","ו","ז","ח","ט","י","כ","ך","ל","מ","ם","נ","ן","ס","ע","פ","ף","צ","ץ","ק","ר","ש","ת"];
const UPPER_LETTERS  = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
const LOWER_LETTERS  = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const DIGIT_CHARS    = ["0","1","2","3","4","5","6","7","8","9"];
const PUNCT_CHARS    = ["!","?",".",","];

const CHAR_GROUPS = [
  { label: "עברית", chars: HEBREW_LETTERS },
  { label: "ABC",   chars: UPPER_LETTERS  },
  { label: "abc",   chars: LOWER_LETTERS  },
  { label: "123",   chars: DIGIT_CHARS    },
  { label: "!?,",   chars: PUNCT_CHARS    },
];

const STORAGE_KEY = "robokeff_font_v2";
const PRESET_COLORS = ["#1a237e","#c62828","#e65100","#2e7d32","#6a1b9a","#111111","#0277bd","#ad1457"];

function deepClone(o) { return JSON.parse(JSON.stringify(o)); }
function loadFont() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) return { ...deepClone(DEFAULT_FONT), ...JSON.parse(s) };
  } catch {}
  return deepClone(DEFAULT_FONT);
}

// ── Display letter — each filled pixel has a black border ──────
function PixelLetter({ grid, color, size, showGrid = false }) {
  const cellBorder = size >= 3 ? "1px solid rgba(0,0,0,0.22)" : "none";
  const emptyBorder = showGrid && size >= 4 ? "1px solid #d0d8e8" : "none";
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", lineHeight: 0 }}>
      {grid.map((row, ri) => (
        <div key={ri} style={{ display: "flex" }}>
          {row.map((cell, ci) => (
            <div key={ci} style={{
              width: size, height: size,
              backgroundColor: cell ? color : "transparent",
              border: cell ? cellBorder : emptyBorder,
              boxSizing: "border-box",
            }} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Interactive pixel editor ───────────────────────────────────
function PixelEditor({ grid, onChange }) {
  const CELL = 34;
  const [painting, setPainting] = useState(null);
  function paint(ri, ci, v) { const n = grid.map(r=>[...r]); n[ri][ci]=v; onChange(n); }
  return (
    <div onMouseUp={()=>setPainting(null)} onMouseLeave={()=>setPainting(null)}
      style={{ userSelect:"none", cursor:"crosshair", display:"inline-block", lineHeight:0, borderRadius:6, overflow:"hidden", border:"2px solid #b0bdd4", boxShadow:"0 2px 12px rgba(0,0,0,0.10)" }}>
      {grid.map((row, ri) => (
        <div key={ri} style={{ display:"flex" }}>
          {row.map((cell, ci) => (
            <div key={ci}
              onMouseDown={()=>{ const v=cell?0:1; setPainting(v); paint(ri,ci,v); }}
              onMouseEnter={()=>{ if(painting!==null) paint(ri,ci,painting); }}
              style={{
                width: CELL, height: CELL,
                backgroundColor: cell ? "#2040c8" : "#f0f4ff",
                border: "1px solid #c8d4e8",
                boxSizing: "border-box",
                boxShadow: cell ? "inset 0 1px 0 rgba(255,255,255,0.2)" : "none",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── RTL-aware multi-line pixel text ───────────────────────────
function PixelText({ text, font, color, size }) {
  const cg = Math.max(1, Math.floor(size * 0.4));
  const wg = Math.max(2, size * 2);
  const lg = Math.max(4, size * 2);
  function lineIsRTL(line) { return [...line].some(ch => /[\u05D0-\u05EA]/.test(ch)); }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:lg, alignItems:"flex-end" }}>
      {text.split("\n").map((line, li) => {
        const rtl = lineIsRTL(line);
        // Split line into words, keeping word order as-is (direction CSS handles word order)
        // For each word, render letters in visual order:
        //   RTL word → reverse so rightmost letter appears first
        //   LTR word → keep normal order
        return (
          <div key={li} style={{ display:"flex", gap:wg, direction: rtl?"rtl":"ltr", flexWrap:"wrap", justifyContent: rtl?"flex-end":"flex-start" }}>
            {line.split(" ").map((word, wi) => {
              const chars = [...word];
              const wordIsRTL = chars.some(ch => /[\u05D0-\u05EA]/.test(ch));
              const ordered = wordIsRTL ? [...chars].reverse() : chars;
              return (
                <div key={wi} style={{ display:"inline-flex", gap:cg, flexDirection: wordIsRTL ? "row-reverse" : "row" }}>
                  {chars.map((ch, ci) => (
                    <PixelLetter key={ci} grid={font[ch]||font[" "]} color={color} size={size} />
                  ))}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────
export default function App() {
  const [view, setView]               = useState("gen");
  const [font, setFont]               = useState(loadFont);
  const [editLetter, setEditLetter]   = useState("א");
  const [editGrid, setEditGrid]       = useState(() => deepClone(loadFont()["א"]));
  const [savedMsg, setSavedMsg]       = useState("");
  const [activeGroup, setActiveGroup] = useState(0);
  const [text, setText]               = useState("Hello שלום");
  const [color, setColor]             = useState("#1a237e");
  const [pixelSize, setPixelSize]     = useState(7);

  function openEdit(letter) { setEditLetter(letter); setEditGrid(deepClone(font[letter])); setView("edit"); }

  function saveLetter() {
    const next = { ...font, [editLetter]: deepClone(editGrid) };
    setFont(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setSavedMsg("נשמר ✓"); }
    catch { setSavedMsg("שגיאה"); }
    setTimeout(() => setSavedMsg(""), 2000);
  }

  function resetLetter() { setEditGrid(deepClone(DEFAULT_FONT[editLetter])); }

  function resetAll() {
    if (!window.confirm("לאפס את כל הפונט לברירת מחדל?")) return;
    const def = deepClone(DEFAULT_FONT);
    setFont(def); setEditGrid(deepClone(def[editLetter]));
    localStorage.removeItem(STORAGE_KEY);
    setSavedMsg("אופס לברירת מחדל ✓"); setTimeout(() => setSavedMsg(""), 2500);
  }

  function download() {
    const ps = pixelSize, cg = Math.max(1,Math.floor(ps*0.4)), wg = Math.max(2,ps*2), lg = Math.max(4,ps*2), lh = 9*ps;
    const lines = text.split("\n");
    const lineWidths = lines.map(line =>
      line.split(" ").reduce((acc,word,wi,arr) =>
        acc + [...word].length*(7*ps+cg) + (wi<arr.length-1?wg:0), 0)
    );
    const W = Math.max(...lineWidths, 80)+40;
    const H = lines.length*lh+(lines.length-1)*lg+40;
    const canvas = document.createElement("canvas");
    canvas.width=W; canvas.height=H;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle="#fff"; ctx.fillRect(0,0,W,H);
    lines.forEach((line,li) => {
      let x = W-20; const y = 20+li*(lh+lg);
      line.split(" ").forEach((word,wi,arr) => {
        [...word].forEach(ch => {
          const g = font[ch]||font[" "]; x -= 7*ps+cg;
          g.forEach((row,ri) => row.forEach((cell,ci) => {
            if (cell) { ctx.fillStyle=color; ctx.fillRect(x+ci*ps, y+ri*ps, ps, ps); }
          }));
        });
        if (wi<arr.length-1) x -= wg;
      });
    });
    const a = document.createElement("a"); a.download="pixel-text.png"; a.href=canvas.toDataURL(); a.click();
  }

  // ── LIGHT THEME TOKENS ────────────────────────────────────────
  const T = {
    pageBg:    "#f0f4fa",
    cardBg:    "#ffffff",
    cardBorder:"#dde4f0",
    label:     "#5a6888",
    labelDim:  "#8a98b8",
    text:      "#1a2340",
    tabActive: "#1a237e",
    tabActiveTxt: "#ffffff",
    tabInactive: "#e8edf8",
    tabInactiveTxt: "#3a4a70",
    previewBg: "#f8faff",
    previewBorder: "#dde4f0",
    shadow:    "0 2px 16px rgba(30,50,120,0.08)",
    inputBg:   "#f4f7ff",
    inputBorder: "#c8d4ec",
  };

  // ── EDITOR VIEW ───────────────────────────────────────────────
  if (view === "edit") return (
    <div style={{ minHeight:"100vh", background: T.pageBg, fontFamily:"'Segoe UI',sans-serif", direction:"rtl", padding:"18px 10px" }}>
      {/* topbar */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", maxWidth:780, margin:"0 auto 14px" }}>
        <button onClick={()=>setView("gen")} style={btn(T.cardBg, T.text, T.cardBorder)}>← חזרה</button>
        <span style={{ fontSize:15, color:T.label, fontWeight:600 }}>✏️ עורך פונט פיקסל</span>
        <button onClick={resetAll} style={btn("#fff0f0","#c62828","#f0c0c0")}>↺ אפס הכל</button>
      </div>

      {/* group tabs */}
      <div style={{ maxWidth:780, margin:"0 auto 10px", display:"flex", gap:6, direction:"ltr" }}>
        {CHAR_GROUPS.map((g,i) => (
          <button key={i} onClick={()=>{ setActiveGroup(i); const f=g.chars[0]; setEditLetter(f); setEditGrid(deepClone(font[f])); }}
            style={{ ...btn(activeGroup===i ? T.tabActive : T.tabInactive, activeGroup===i ? T.tabActiveTxt : T.tabInactiveTxt, activeGroup===i ? T.tabActive : T.cardBorder), flex:1, fontWeight:activeGroup===i?"bold":"normal", fontSize:14 }}>
            {g.label}
          </button>
        ))}
      </div>

      {/* letter picker */}
      <div style={{ maxWidth:780, margin:"0 auto 14px", background:T.cardBg, borderRadius:14, padding:12, border:`1px solid ${T.cardBorder}`, boxShadow:T.shadow }}>
        <div style={{ display:"flex", flexWrap:"wrap", gap:5, direction: CHAR_GROUPS[activeGroup].label==="עברית"?"rtl":"ltr" }}>
          {CHAR_GROUPS[activeGroup].chars.map(l => (
            <button key={l} onClick={()=>{ setEditLetter(l); setEditGrid(deepClone(font[l])); }}
              style={{ width:46, height:46, padding:3,
                background: l===editLetter ? "#e8ecff" : T.cardBg,
                border: l===editLetter ? "2px solid #1a237e" : `2px solid ${T.cardBorder}`,
                borderRadius:8, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow: l===editLetter ? "0 0 0 3px rgba(26,35,126,0.12)" : "none",
              }}>
              <PixelLetter grid={font[l]} color={l===editLetter?"#1a237e":"#5a6888"} size={4} />
            </button>
          ))}
        </div>
      </div>

      {/* editor card */}
      <div style={{ maxWidth:780, margin:"0 auto", background:T.cardBg, border:`1px solid ${T.cardBorder}`, borderRadius:18, padding:"22px 18px", display:"flex", gap:28, flexWrap:"wrap", justifyContent:"center", boxShadow:T.shadow }}>
        {/* grid */}
        <div>
          <p style={{ color:T.labelDim, fontSize:11, margin:"0 0 8px 0", textAlign:"center" }}>לחץ / גרור לצביעה</p>
          <PixelEditor grid={editGrid} onChange={setEditGrid} />
        </div>

        {/* preview + controls */}
        <div style={{ display:"flex", flexDirection:"column", gap:12, minWidth:160, alignItems:"center" }}>
          <div style={{ width:"100%" }}>
            <p style={{ color:T.labelDim, fontSize:11, margin:"0 0 6px 0", textAlign:"center" }}>תצוגה מקדימה</p>
            <div style={{ background:T.previewBg, border:`1px solid ${T.previewBorder}`, borderRadius:12, padding:14, display:"flex", alignItems:"center", justifyContent:"center", minWidth:100, minHeight:80 }}>
              <PixelLetter grid={editGrid} color="#1a237e" size={13} />
            </div>
            <div style={{ textAlign:"center", marginTop:6, fontSize:30, color:"#8898c0" }}>{editLetter}</div>
          </div>

          <button onClick={saveLetter} style={{ ...btn("#1a237e","#fff","#1a237e"), padding:"11px 24px", fontSize:14, fontWeight:"bold", width:"100%" }}>💾 שמור</button>
          <button onClick={resetLetter} style={{ ...btn(T.cardBg, T.label, T.cardBorder), width:"100%" }}>↺ אפס אות זו</button>

          {savedMsg && (
            <div style={{ background: savedMsg.includes("✓")?"#edfff5":"#fff0f0", border:`1px solid ${savedMsg.includes("✓")?"#34c77a":"#f08080"}`, borderRadius:8, padding:"7px 14px", color: savedMsg.includes("✓")?"#1a7a50":"#c62828", fontSize:13, textAlign:"center" }}>{savedMsg}</div>
          )}

          <div style={{ marginTop:4, width:"100%" }}>
            <p style={{ color:T.labelDim, fontSize:10, margin:"0 0 5px 0" }}>כל האותיות בקבוצה:</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:3, maxWidth:165 }}>
              {CHAR_GROUPS[activeGroup].chars.map(l => (
                <div key={l} onClick={()=>{ setEditLetter(l); setEditGrid(deepClone(font[l])); }}
                  style={{ cursor:"pointer", padding:3, borderRadius:5, background: l===editLetter?"#e8ecff":"transparent", border: l===editLetter?"1px solid #a0b0e0":"1px solid transparent" }}>
                  <PixelLetter grid={font[l]} color={l===editLetter?"#1a237e":"#8898c0"} size={3} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ── GENERATOR VIEW ─────────────────────────────────────────────
  return (
    <div style={{ minHeight:"100vh", background: T.pageBg, display:"flex", flexDirection:"column", alignItems:"center", padding:"28px 10px", fontFamily:"'Segoe UI',sans-serif", direction:"rtl" }}>

      {/* header */}
      <div style={{ textAlign:"center", marginBottom:24 }}>
        <div style={{ display:"inline-block", background:T.cardBg, borderRadius:16, padding:"14px 24px", boxShadow:T.shadow, border:`1px solid ${T.cardBorder}`, marginBottom:8 }}>
          <PixelText text="RoboKeff" font={font} color="#e65100" size={6} />
        </div>
        <p style={{ color:T.labelDim, fontSize:13, margin:0 }}>מחולל פונט פיקסל — עברית + אנגלית</p>
      </div>

      {/* main card */}
      <div style={{ background:T.cardBg, border:`1px solid ${T.cardBorder}`, borderRadius:20, padding:"22px 24px", width:"100%", maxWidth:740, boxShadow:T.shadow }}>

        <label style={{ color:T.label, fontSize:12, fontWeight:600, display:"block", marginBottom:6 }}>הקלד טקסט</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={3}
          style={{ width:"100%", boxSizing:"border-box", background:T.inputBg, border:`1px solid ${T.inputBorder}`, borderRadius:10, color:T.text, fontSize:18, padding:"10px 14px", direction:"rtl", fontFamily:"'Heebo',sans-serif", resize:"vertical", outline:"none", marginBottom:18 }}
          placeholder="Hello שלום 2025" />

        {/* controls */}
        <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:20 }}>
          <div style={{ flex:1, minWidth:180 }}>
            <label style={{ color:T.label, fontSize:12, fontWeight:600, display:"block", marginBottom:8 }}>צבע</label>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
              {PRESET_COLORS.map(c => (
                <button key={c} onClick={()=>setColor(c)} style={{ width:28, height:28, borderRadius:8, background:c, cursor:"pointer", border: color===c?"3px solid #1a237e":"2px solid transparent", transform:color===c?"scale(1.18)":"scale(1)", transition:"transform 0.1s", boxShadow: color===c?"0 0 0 2px white, 0 0 0 4px "+c:"none" }} />
              ))}
              <input type="color" value={color} onChange={e=>setColor(e.target.value)}
                style={{ width:28, height:28, borderRadius:8, border:`2px dashed ${T.inputBorder}`, background:T.inputBg, cursor:"pointer", padding:1 }} />
            </div>
          </div>
          <div style={{ flex:1, minWidth:130 }}>
            <label style={{ color:T.label, fontSize:12, fontWeight:600, display:"block", marginBottom:8 }}>גודל: <strong style={{ color:T.text }}>{pixelSize}px</strong></label>
            <input type="range" min={2} max={18} value={pixelSize} onChange={e=>setPixelSize(Number(e.target.value))}
              style={{ width:"100%", accentColor:color }} />
          </div>
        </div>

        {/* preview box */}
        <div style={{ background:T.previewBg, border:`2px solid ${T.previewBorder}`, borderRadius:14, padding:"24px 20px", minHeight:70, display:"flex", justifyContent:"flex-end", alignItems:"center", marginBottom:16, overflow:"auto" }}>
          {text.trim()
            ? <PixelText text={text} font={font} color={color} size={pixelSize} />
            : <span style={{ color:T.labelDim, fontSize:13 }}>הקלד טקסט לתצוגה מקדימה</span>}
        </div>

        {/* action buttons */}
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={download} style={{ flex:2, padding:"12px", background:`linear-gradient(135deg,${color},${color}cc)`, color:"#fff", border:"none", borderRadius:10, fontSize:14, fontWeight:"bold", cursor:"pointer", boxShadow:`0 3px 12px ${color}55` }}>
            ⬇ הורד PNG
          </button>
          <button onClick={()=>setView("edit")} style={{ flex:1, padding:"12px", background:T.cardBg, color:T.tabActive, border:`2px solid ${T.tabActive}`, borderRadius:10, fontSize:14, fontWeight:"bold", cursor:"pointer" }}>
            ✏️ ערוך פונט
          </button>
        </div>
      </div>

      {/* all characters strip */}
      <div style={{ marginTop:18, background:T.cardBg, border:`1px solid ${T.cardBorder}`, borderRadius:16, padding:"14px 14px", width:"100%", maxWidth:740, boxShadow:T.shadow }}>
        <p style={{ color:T.labelDim, fontSize:11, fontWeight:600, margin:"0 0 12px 0", textAlign:"center" }}>כל התווים — לחץ לעריכה</p>
        {CHAR_GROUPS.map((grp,gi) => (
          <div key={gi} style={{ marginBottom: gi<CHAR_GROUPS.length-1?12:0 }}>
            <p style={{ color:T.label, fontSize:10, fontWeight:700, margin:"0 0 5px 4px", textTransform:"uppercase", letterSpacing:1 }}>{grp.label}</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5, direction: grp.label==="עברית"?"rtl":"ltr" }}>
              {grp.chars.map(ch => (
                <div key={ch} onClick={()=>openEdit(ch)}
                  style={{ textAlign:"center", cursor:"pointer", padding:"5px 4px", borderRadius:7, background:T.previewBg, border:`1px solid ${T.cardBorder}`, transition:"box-shadow 0.1s" }}
                  title={`ערוך ${ch}`}>
                  <PixelLetter grid={font[ch]} color={color} size={3} />
                  <div style={{ color:T.labelDim, fontSize:8, marginTop:2, fontWeight:600 }}>{ch}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function btn(bg, color, border) {
  return { padding:"8px 14px", background:bg, color, border:`1px solid ${border}`, borderRadius:9, cursor:"pointer", fontSize:13, fontFamily:"inherit", boxSizing:"border-box" };
}
