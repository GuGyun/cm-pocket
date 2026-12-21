# 감리 수첩 (오프라인 웹앱)

건설 감리원이 현장에서 쓰는 아이폰용 수첩: 사진·영상 보드판, 도면(DXF·DWG) 길이 측정, 법령 핸드북.
한 번 열면 서비스 워커가 모든 파일을 저장해 인터넷 없이 열린다.

- 원본 생성 스크립트: make_offline.py (Claude 프로젝트 파일)
- DWG 해석: @mlightcad/libredwg-web 0.9.10 (GPL-3.0), dwg/NOTICE.txt 참고
- 법령 데이터: legalize-kr/legalize-kr, legalize-kr/admrule-kr (국가법령정보센터 원문)
