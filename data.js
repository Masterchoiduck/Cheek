// ASUNG 프로젝트 체크리스트 데이터
const checklistData = {
    "part1": {
        title: "Part 1. 기초 플랫폼 개발 (Foundational Platform)",
        description: "모든 솔루션 기능의 기반이 되는 공통 핵심 기술과 시스템을 구축합니다.",
        sections: {
            "cloud-infra": {
                title: "1. 클라우드 인프라 및 보안",
                items: [
                    "클라우드 제공사(AWS/GCP 등) 선정 및 테넌트 격리를 위한 VPC 네트워크 아키텍처 설계",
                    "오브젝트 스토리지(S3 등) 및 관계형 데이터베이스(RDS 등) 설정",
                    "데이터 저장/전송 암호화(KMS, TLS 1.3) 및 불변성(WORM) 정책 적용",
                    "서비스 상태 모니터링, 로깅, 알림 시스템 구축"
                ]
            },
            "data-pipeline": {
                title: "2. 데이터 인입 파이프라인",
                items: [
                    "파일 업로드 API 엔드포인트 및 이메일 첨부파일 수집 기능 개발",
                    "외부 시스템 연동을 위한 CSV/API 커넥터 프레임워크 설계",
                    "OCR(광학 문자 인식) 엔진 연동 및 비동기 처리를 위한 메시지 큐(RabbitMQ 등) 구축"
                ]
            },
            "rag-pipeline": {
                title: "3. 핵심 RAG 파이프라인 (ASUNG Retriever)",
                items: [
                    "텍스트 Chunking 및 PII(개인정보) 마스킹 모듈 개발",
                    "임베딩 모델 선정 및 벡터 DB(Pinecone 등) 구축",
                    "키워드 검색 엔진(Elasticsearch 등) 연동 및 하이브리드 검색 로직 구현",
                    "사용자 권한, 문서 최신성 등을 반영하는 Re-ranker 기본 모델 구현"
                ]
            },
            "llm-inference": {
                title: "4. LLM 추론 시스템",
                items: [
                    "외부 LLM(GPT, Claude 등) 연동을 위한 API 모듈 및 모델 라우터 개발",
                    "프롬프트 템플릿 관리 및 3중 캐싱(Prompt, Snippet, Summary) 시스템 구현"
                ]
            },
            "blockchain": {
                title: "5. 블록체인 무결성 증명",
                items: [
                    "데이터 활동 로그 해싱 및 머클 트리 구성 모듈 개발",
                    "스마트 컨트랙트 개발 및 블록체인 네트워크 연동"
                ]
            },
            "common-system": {
                title: "6. 공통 시스템 및 프론트엔드",
                items: [
                    "PC/모바일 반응형 웹 프론트엔드 프레임워크 구축 (React/Vue 등) 및 공통 디자인 시스템 정의",
                    "사용자 회원가입/로그인/인증 시스템 및 역할 기반 접근 제어(RBAC) 프레임워크 개발",
                    "구독 플랜 및 결제(PG) 연동 모듈 개발",
                    "슈퍼 어드민(관리자) 대시보드 기본 골격 개발"
                ]
            }
        }
    },
    "part2": {
        title: "Part 2. 솔루션 기능별 상세 개발 (Features)",
        description: "기초 플랫폼 위에 구축될 각각의 사용자 기능에 대한 상세 개발 내용입니다.",
        sections: {
            "enterprise-management": {
                title: "A. 기업용 솔루션 - 1. 경영기획 부문",
                subsections: {
                    "ai-advisor": {
                        title: "AI 경영 어드바이저 (고도화)",
                        description: "매일 아침 핵심 데이터를 브리핑하고, 대화형으로 데이터를 분석/가공하며, 시나리오 기반 예측으로 대표님의 의사결정을 지원합니다.",
                        items: [
                            "핵심 KPI 데이터(매출, 재고 등) 정기 집계를 위한 ETL 파이프라인 개발",
                            "데이터 이상 징후 감지 및 자연어 브리핑 텍스트 생성 모듈 개발",
                            "사용자의 자연어 질문을 DB 쿼리로 변환하는 NLQ(Natural Language Query) 엔진 연동",
                            "분석 데이터를 표, 차트 등 시각 자료로 동적 생성하는 API 개발",
                            "시나리오 예측 모델(가격 변동 시 매출 예측 등) 연동 API 개발",
                            "STT(음성인식) 연동 및 '보고서 만들어줘' 같은 음성 명령어 처리 로직 개발",
                            "브리핑, 대화형 채팅, 동적 차트가 표시되는 전용 대시보드 프론트엔드 UI/UX 개발"
                        ]
                    },
                    "ai-business-plan": {
                        title: "AI 사업계획서/제안서 작성 지원",
                        description: "정부 지원사업, 은행 대출 등 복잡한 문서 작성 시, 회사의 데이터를 기반으로 개요와 핵심 내용을 자동 구성합니다.",
                        items: [
                            "내부 데이터(재무, 실적 등)를 RAG 파이프라인과 연동하여 근거 자료로 활용하는 로직 개발",
                            "문서 종류(사업계획서, 제안서 등)별 표준 목차 및 구조를 생성하는 LLM 프롬프트 개발",
                            "생성된 초안을 편집하고 저장/출력하는 문서 편집기 프론트엔드 UI/UX 개발"
                        ]
                    },
                    "ai-demand-prediction": {
                        title: "AI 데이터 기반 수요 예측",
                        description: "과거 판매 데이터, 계절 등의 변수를 분석하여 미래 제품 수요량을 예측하고 안정적인 재고 계획을 지원합니다.",
                        items: [
                            "시계열 예측 AI 모델(ARIMA, LSTM 등) 선정 및 학습 파이프라인 구축",
                            "판매, 재고, 외부 요인(계절, 이벤트) 데이터 전처리 및 모델 피처(Feature) 생성 로직 개발",
                            "예측 결과(수요량, 신뢰 구간)를 시각화하여 보여주는 대시보드 UI/UX 개발"
                        ]
                    },
                    "ai-meeting-minutes": {
                        title: "AI 회의록 자동 생성 및 요약",
                        description: "회의 음성을 텍스트로 변환하고, 안건별 요약 및 담당자별 Action Item을 자동 추출합니다.",
                        items: [
                            "STT(음성-텍스트 변환) 엔진 연동 및 화자 분리(Speaker Diarization) 기술 적용",
                            "변환된 텍스트에서 핵심 안건 및 결정 사항을 요약하는 LLM 프롬프트 개발",
                            "'누가, 무엇을, 언제까지' 형태의 Action Item을 정형 데이터로 추출하는 로직 개발",
                            "생성된 회의록을 편집하고 공유하는 프론트엔드 UI/UX 개발"
                        ]
                    },
                    "ai-competitor-monitoring": {
                        title: "AI 경쟁사/고객사 모니터링",
                        description: "주요 경쟁사/고객사의 웹사이트, 뉴스 등을 매일 확인하여 의미 있는 변화 감지 시 즉시 알림을 보냅니다.",
                        items: [
                            "지정된 웹사이트의 정보를 주기적으로 수집하는 웹 크롤러(Web Crawler) 개발",
                            "수집된 정보에서 이전과 달라진 부분(가격, 신제품 등)을 탐지하는 로직 개발",
                            "변화 내용을 요약하여 사용자에게 알림을 보내는 기능 개발"
                        ]
                    },
                    "ai-government-support": {
                        title: "AI 정부지원사업 맞춤 추천",
                        description: "수많은 정부 지원사업 공고 중, 우리 회사에 가장 적합한 사업을 AI가 선별하여 추천합니다.",
                        items: [
                            "정부 지원사업 포털(K-Startup 등)의 공고를 정기적으로 수집하는 크롤러 개발",
                            "회사의 프로필(업종, 규모, 소재지 등)과 공고의 자격 요건을 매칭하는 알고리즘 개발",
                            "추천된 지원사업 목록과 필요 서류를 정리하여 보여주는 프론트엔드 UI/UX 개발"
                        ]
                    }
                }
            },
            "enterprise-admin": {
                title: "A. 기업용 솔루션 - 2. 관리 부문",
                items: [
                    "AI 근태관리 및 자동 급여계산: 출퇴근 기록 데이터 연동, 연장/야간 수당 계산 로직, 급여대장 생성 기능 개발",
                    "AI 직원 교육 및 온보딩 챗봇: 사내 규정/문서를 기반으로 Q&A가 가능한 RAG 챗봇 개발",
                    "AI 법인차량 운행일지 자동 기록: GPS 데이터 연동, 운행 목적/거리 기반 운행일지 자동 생성 기능 개발",
                    "NFC 기반 출입 및 보안 관리: NFC 리더기 연동, 출입 로그 기록, 이상 패턴(허가 외 시간 출입 등) 감지 및 경고 기능 개발",
                    "NFC 기반 비품/소모품 간편 신청: NFC 태그-비품 매핑, 태그 시 신청 팝업 호출, 총무팀에 신청 알림 전송 기능 개발",
                    "AI 계약서 관리 및 만료일 알림: 계약서 OCR 및 핵심 조항(계약 기간 등) 추출, 만료일 도래 시 자동 알림 기능 개발"
                ]
            },
            "enterprise-procurement": {
                title: "A. 기업용 솔루션 - 3. 구매/자재팀",
                items: [
                    "AI 최적 재고 관리: 판매/생산 데이터 연동, 최적 발주 시점/수량 예측 모델, 발주 필요 알림 기능 개발",
                    "AI 견적서 자동 비교: 견적서 OCR 및 품목/단가/조건 등 핵심 정보 추출, 비교표 자동 생성 기능 개발",
                    "발주서(PO) 자동 생성 및 관리: 확정 견적 기반 발주서 자동 생성, 입고까지 상태 추적 기능 개발",
                    "주요 원자재 가격 변동 알림: 외부 가격 정보 사이트 크롤링, 가격 변동 감지 및 알림 기능 개발",
                    "AI 납기 지연 예측: 거래처별 과거 데이터 분석, 납기 지연 가능성 예측 모델, 사전 경고 기능 개발",
                    "NFC 기반 자재 입출고 관리: NFC 태그-자재 매핑, 태그 시 자동 입출고 기록 및 재고 연동 기능 개발"
                ]
            },
            "enterprise-finance": {
                title: "A. 기업용 솔루션 - 4. 재무/회계팀",
                items: [
                    "회계 OCR 및 자동 전표 처리: 영수증/세금계산서 OCR, 자동 분개(계정과목 추천) 기능 개발",
                    "AI 경비/지출 이상 패턴 분석: 법인카드 데이터 연동, 내부 규정 위반(한도 초과 등) 감지 규칙 엔진 개발",
                    "부가세 신고 자료 자동 준비: 홈택스/카드사 데이터 연동, 신고 필요 자료 자동 취합 및 정리 기능 개발",
                    "AI 자금일보 자동 생성: 은행 계좌 입출금 내역 API 연동, 일일 시재 보고서 자동 생성 기능 개발",
                    "미수금/미지급금 관리 및 알림: 거래처별 만기일 관리, 결제일 도래 시 자동 알림 기능 개발",
                    "AI 프로젝트별 원가 계산: 프로젝트별 자재비/인건비 자동 집계 및 손익 분석 리포트 기능 개발"
                ]
            },
            "enterprise-sales": {
                title: "A. 기업용 솔루션 - 5. 영업/CS팀",
                items: [
                    "AI 24시간 문의/견적 챗봇: 홈페이지/카카오톡 연동, 시나리오 기반 응대, 견적 요청 처리 기능 개발",
                    "AI 고객 데이터 분석 및 관리: 고객 데이터 정제, 특정 조건 고객 리스트 추출(세그멘테이션) 기능 개발",
                    "AI 맞춤형 영업 이메일/문자 생성: 고객 그룹별 개인화된 메시지 초안 자동 생성 기능 개발",
                    "NFC 활용 제품/서비스 소개: NFC 태그-제품 매핑, 태그 시 상세 정보 모바일 페이지 호출 기능 개발",
                    "AI 상담 내용 요약 및 자동 등록: STT 연동, 통화 내용 요약 및 핵심 키워드 태깅, CRM 연동 기능 개발",
                    "AI 재구매 시점 예측 알림: 고객별 구매 주기 분석, 재구매 예측 및 영업 담당자 알림 기능 개발"
                ]
            },
            "enterprise-production": {
                title: "A. 기업용 솔루션 - 6. 현장/생산팀",
                items: [
                    "예지보전(PdM) 라이트: 전류 센서 데이터 수집 API, 이상 패턴 감지 AI 모델, 고장 징후 알림 기능 개발",
                    "생산 스케줄링 최적화: 주문/작업 데이터 기반 최적 작업 순서 배치 알고리즘 개발",
                    "비전 AI 품질 검사(QC): 스마트폰 카메라 연동, 이미지 기반 불량(부품 누락 등) 판별 모델 개발",
                    "AI 안전 관리: CCTV 스트림 연동, 안전모 미착용 등 불안전 행동 감지 모델, 실시간 경고 기능 개발",
                    "NFC 기반 설비 점검 및 이력 관리: NFC 태그-설비 매핑, 점검 체크리스트 표시 및 결과 저장 기능 개발",
                    "NFC 활용 작업 지시 및 보고: NFC 태그-공정 매핑, 작업 내용 표시 및 시작/종료 시간 자동 기록 기능 개발"
                ]
            },
            "small-business-owner": {
                title: "B. 자영업/소상공인용 솔루션 - 1. AI 오너 어드바이저",
                description: "사장님이 매일매일의 장사에 대해 궁금한 것을 말로 물어보면 즉시 답해주는 똑똑한 경영 코치입니다.",
                items: [
                    "소상공인 용어에 특화된 자연어 이해(NLU) 모델 개발",
                    "POS, 예약 시스템 등 핵심 데이터 소스와의 실시간 연동 API 개발",
                    "일일 매출, 인기 메뉴, 재방문율 등 핵심 지표를 음성 또는 텍스트로 브리핑하는 기능 개발",
                    "SNS 홍보 문구, 이벤트 아이디어 등 마케팅 콘텐츠를 생성하는 LLM 프롬프트 개발",
                    "모바일 친화적인 대화형 채팅 프론트엔드 UI/UX 개발"
                ]
            },
            "small-business-restaurant": {
                title: "B. 자영업/소상공인용 솔루션 - 2. 요식업 패키지",
                items: [
                    "AI 예약 & 주문 챗봇: 카카오톡 등 외부 메신저 API 연동, 예약 가능 시간 확인, 관리자에게 알림 및 원터치 확정 기능 개발",
                    "AI 스마트 발주: POS 데이터/날씨 정보 연동, 식자재 수요 예측 모델, 추천 발주 리스트 생성 기능 개발",
                    "AI 리뷰 관리: 배달앱/포털 리뷰 크롤링, 긍정/부정 키워드 분석, AI 답글 추천 기능 개발",
                    "AI SNS 마케팅 도우미: 이벤트 기반 홍보 문구 및 해시태그 자동 생성 기능 개발",
                    "NFC 스마트 주문/호출: NFC 태그-테이블 매핑, 태그 시 모바일 주문 페이지 호출 또는 직원 호출 기능 개발",
                    "AI 메뉴 컨설턴트: 판매 데이터 분석 기반 수익성/인기 메뉴 분석 및 리포트 기능 개발"
                ]
            },
            "small-business-retail": {
                title: "B. 자영업/소상공인용 솔루션 - 3. 도소매업 패키지",
                items: [
                    "AI 재고 관리: 판매 데이터 기반 실시간 재고 파악 및 과소/과다 재고 알림 기능 개발",
                    "AI 단골 고객 분석: 구매 주기/선호 상품 분석, 맞춤형 마케팅 메시지 자동 발송 기능 개발",
                    "AI 온라인 쇼핑몰 연동: 스마트스토어 등 쇼핑몰 API 연동, 온/오프라인 재고 동기화 기능 개발",
                    "AI 코디 추천 챗봇: 상품 DB 기반 고객 문의 응대 및 상품 조합 추천 기능 개발",
                    "AI 디스플레이 분석: 매장 내 카메라(또는 센서) 데이터 분석, 고객 체류 시간 기반 상품 진열 추천 기능 개발",
                    "NFC 상품 정보 태그: NFC 태그-상품 매핑, 태그 시 상세 정보/후기 모바일 페이지 호출 기능 개발"
                ]
            },
            "small-business-service": {
                title: "B. 자영업/소상공인용 솔루션 - 4. 서비스업 패키지 (고객 경험 중심)",
                items: [
                    "24시간 '내 시간' 맞춤 예약 시스템: 담당자별 스케줄 연동, 고객의 셀프 예약/변경/취소, 자동 알림톡 발송 기능 개발",
                    "나만의 서비스 관리 페이지 (마이페이지): 고객 인증, 개인별 서비스 내역/잔여 횟수/포인트 조회 API 및 UI 개발",
                    "NFC 태그로 즐기는 스마트 서비스: NFC 태그-서비스(운동기구, 교재 등) 매핑, 개인화된 콘텐츠(운동 루틴, 강의 영상) 호출 기능 개발",
                    "1:1 케어 챗봇 및 자동 팔로우업: 서비스 후 자동 안부/관리팁 메시지 발송, 24시간 Q&A 챗봇 기능 개발",
                    "자동으로 쌓이는 단골 스탬프/포인트: 결제 연동 자동 적립, 고객의 포인트 조회 및 사용 기능 개발",
                    "AI 개인별 맞춤 추천: 고객 서비스 이력 분석, 다음 방문 시 추천 서비스/상품 제안 AI 모델 개발"
                ]
            }
        }
    }
};

// 체크리스트 상태 관리 클래스
class ChecklistManager {
    constructor() {
        this.checkedItems = this.loadCheckedItems();
        this.allItems = [];
        this.initializeAllItems();
    }

    initializeAllItems() {
        this.allItems = [];
        
        // Part 1의 모든 항목들 수집
        Object.keys(checklistData.part1.sections).forEach(sectionKey => {
            const section = checklistData.part1.sections[sectionKey];
            section.items.forEach((item, index) => {
                this.allItems.push({
                    id: `part1-${sectionKey}-${index}`,
                    text: item,
                    section: section.title,
                    part: 'part1'
                });
            });
        });

        // Part 2의 모든 항목들 수집
        Object.keys(checklistData.part2.sections).forEach(sectionKey => {
            const section = checklistData.part2.sections[sectionKey];
            
            if (section.subsections) {
                // 서브섹션이 있는 경우
                Object.keys(section.subsections).forEach(subKey => {
                    const subsection = section.subsections[subKey];
                    subsection.items.forEach((item, index) => {
                        this.allItems.push({
                            id: `part2-${sectionKey}-${subKey}-${index}`,
                            text: item,
                            section: section.title,
                            subsection: subsection.title,
                            part: 'part2'
                        });
                    });
                });
            } else {
                // 서브섹션이 없는 경우
                section.items.forEach((item, index) => {
                    this.allItems.push({
                        id: `part2-${sectionKey}-${index}`,
                        text: item,
                        section: section.title,
                        part: 'part2'
                    });
                });
            }
        });
    }

    loadCheckedItems() {
        const stored = localStorage.getItem('asungChecklistState');
        return stored ? JSON.parse(stored) : {};
    }

    saveCheckedItems() {
        localStorage.setItem('asungChecklistState', JSON.stringify(this.checkedItems));
    }

    toggleItem(itemId) {
        this.checkedItems[itemId] = !this.checkedItems[itemId];
        this.saveCheckedItems();
    }

    isChecked(itemId) {
        return !!this.checkedItems[itemId];
    }

    getCheckedItemsData() {
        const checkedItems = [];
        this.allItems.forEach(item => {
            if (this.isChecked(item.id)) {
                checkedItems.push({
                    id: item.id,
                    text: item.text,
                    section: item.section,
                    subsection: item.subsection || null,
                    part: item.part,
                    timestamp: new Date().toISOString()
                });
            }
        });
        return checkedItems;
    }

    getProgressData() {
        const totalItems = this.allItems.length;
        const checkedCount = Object.values(this.checkedItems).filter(Boolean).length;
        const percentage = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;
        
        return {
            total: totalItems,
            checked: checkedCount,
            percentage: percentage
        };
    }

    toggleAll() {
        const allChecked = this.allItems.every(item => this.isChecked(item.id));
        
        this.allItems.forEach(item => {
            this.checkedItems[item.id] = !allChecked;
        });
        
        this.saveCheckedItems();
        return !allChecked;
    }
}