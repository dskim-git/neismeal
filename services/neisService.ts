
import { NEIS_API_KEY, NEIS_BASE_URL } from '../constants';
import { NeisSchoolResponse, NeisMealResponse, School, Meal } from '../types';

export const fetchSchoolInfo = async (atptCode: string, schoolName: string): Promise<School[]> => {
  const url = `${NEIS_BASE_URL}/schoolInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${atptCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`;
  
  try {
    const response = await fetch(url);
    const data: NeisSchoolResponse = await response.json();
    
    if (data.schoolInfo && data.schoolInfo[1] && data.schoolInfo[1].row) {
      return data.schoolInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error('Error fetching school info:', error);
    return [];
  }
};

export const fetchMealInfo = async (
  atptCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<Meal[]> => {
  const url = `${NEIS_BASE_URL}/mealServiceDietInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${startDate}&MLSV_TO_YMD=${endDate}`;
  
  try {
    const response = await fetch(url);
    const data: NeisMealResponse = await response.json();
    
    if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
      return data.mealServiceDietInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error('Error fetching meal info:', error);
    return [];
  }
};

/**
 * Parses the DDISH_NM string from NEIS API.
 * Removes allergy codes and splits by <br/>
 */
export const parseMenu = (menuStr: string): string[] => {
  // Typical format: "요리명(번호.번호)<br/>요리명2"
  return menuStr
    .split('<br/>')
    .map(item => item.replace(/\([0-9.]+\)/g, '').trim())
    .filter(item => item.length > 0);
};

export const formatDateForDisplay = (ymd: string): string => {
  const year = ymd.substring(0, 4);
  const month = ymd.substring(4, 6);
  const day = ymd.substring(6, 8);
  return `${year}년 ${month}월 ${day}일`;
};
