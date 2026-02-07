
export interface EducationOffice {
  code: string;
  name: string;
}

export interface School {
  ATPT_OFCDC_SC_CODE: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  ORG_RDNMA: string;
}

export interface Meal {
  MLSV_YMD: string; // YYYYMMDD
  MMEAL_SC_NM: string; // 조식, 중식, 석식
  DDISH_NM: string; // 요리명
  CAL_INFO: string; // 칼로리
  NTR_INFO: string; // 영양정보
}

export interface NeisMealResponse {
  mealServiceDietInfo?: [
    { head: any[] },
    { row: Meal[] }
  ];
}

export interface NeisSchoolResponse {
  schoolInfo?: [
    { head: any[] },
    { row: School[] }
  ];
}
