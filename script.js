// 메인 JavaScript 파일
class ChecklistApp {
    constructor() {
        this.manager = new ChecklistManager();
        this.init();
    }

    init() {
        this.renderChecklist();
        this.bindEvents();
        this.updateProgress();
    }

    bindEvents() {
        // 전체 선택/해제 버튼
        document.getElementById('toggleAllBtn').addEventListener('click', () => {
            const newState = this.manager.toggleAll();
            this.renderChecklist();
            this.updateProgress();
            this.showToast(newState ? '모든 항목이 선택되었습니다' : '모든 항목 선택이 해제되었습니다');
        });

        // JSON 복사 버튼
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.showJsonModal();
        });

        // 모달 관련 이벤트
        document.getElementById('closeBtn').addEventListener('click', () => {
            this.hideModal();
        });

        document.getElementById('copyBtn').addEventListener('click', () => {
            this.copyToClipboard();
        });

        // JSON 입력 모달 관련 이벤트
        document.getElementById('jsonInputCloseBtn').addEventListener('click', () => {
            this.hideJsonInputModal();
        });

        document.getElementById('loadJsonBtn').addEventListener('click', () => {
            this.loadJsonData();
        });

        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllSelections();
        });

        // 모달 외부 클릭 시 닫기
        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target.id === 'modal') {
                this.hideModal();
            }
        });

        document.getElementById('jsonInputModal').addEventListener('click', (e) => {
            if (e.target.id === 'jsonInputModal') {
                this.hideJsonInputModal();
            }
        });

        // ESC 키로 모달 닫기
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
                this.hideJsonInputModal();
            }
        });

        // 비밀 명령어 감지
        this.setupSecretCommand();
    }

    renderChecklist() {
        const container = document.getElementById('checklistContainer');
        container.innerHTML = '';

        // Part 1 렌더링
        const part1Element = this.createPartElement(checklistData.part1, 'part1');
        container.appendChild(part1Element);

        // Part 2 렌더링
        const part2Element = this.createPartElement(checklistData.part2, 'part2');
        container.appendChild(part2Element);
    }

    createPartElement(partData, partKey) {
        const partDiv = document.createElement('div');
        partDiv.className = 'section';

        const headerDiv = document.createElement('div');
        headerDiv.className = 'section-header';
        headerDiv.innerHTML = `
            <div>
                <div class="section-title">${partData.title}</div>
                <p style="margin: 5px 0 0 0; font-size: 0.9rem; opacity: 0.9;">${partData.description}</p>
            </div>
            <i class="fas fa-chevron-down toggle-icon"></i>
        `;

        headerDiv.addEventListener('click', () => {
            partDiv.classList.toggle('collapsed');
        });

        partDiv.appendChild(headerDiv);

        const sectionsContainer = document.createElement('div');
        sectionsContainer.className = 'subsection';

        Object.keys(partData.sections).forEach(sectionKey => {
            const section = partData.sections[sectionKey];
            const sectionElement = this.createSectionElement(section, partKey, sectionKey);
            sectionsContainer.appendChild(sectionElement);
        });

        partDiv.appendChild(sectionsContainer);
        return partDiv;
    }

    createSectionElement(sectionData, partKey, sectionKey) {
        const sectionDiv = document.createElement('div');

        if (sectionData.subsections) {
            // 서브섹션이 있는 경우
            sectionDiv.innerHTML = `
                <div class="subsection-header">
                    <div class="subsection-title">${sectionData.title}</div>
                    <i class="fas fa-chevron-down toggle-icon"></i>
                </div>
            `;

            const subsectionsContainer = document.createElement('div');
            subsectionsContainer.className = 'checklist-items';

            Object.keys(sectionData.subsections).forEach(subKey => {
                const subsection = sectionData.subsections[subKey];
                const subsectionElement = this.createSubsectionElement(subsection, partKey, sectionKey, subKey);
                subsectionsContainer.appendChild(subsectionElement);
            });

            sectionDiv.appendChild(subsectionsContainer);

            // 섹션 토글 이벤트
            const header = sectionDiv.querySelector('.subsection-header');
            header.addEventListener('click', () => {
                const items = sectionDiv.querySelector('.checklist-items');
                const isVisible = items.style.maxHeight !== '0px' && items.style.maxHeight !== '';
                
                if (isVisible) {
                    items.style.maxHeight = '0px';
                    items.style.opacity = '0';
                    items.style.padding = '0';
                    header.querySelector('.toggle-icon').style.transform = 'rotate(-90deg)';
                } else {
                    items.style.maxHeight = items.scrollHeight + 'px';
                    items.style.opacity = '1';
                    items.style.padding = '';
                    header.querySelector('.toggle-icon').style.transform = 'rotate(0deg)';
                }
            });
        } else {
            // 서브섹션이 없는 경우
            sectionDiv.innerHTML = `
                <div class="subsection-header">
                    <div class="subsection-title">${sectionData.title}</div>
                    <i class="fas fa-chevron-down toggle-icon"></i>
                </div>
            `;

            const itemsContainer = document.createElement('div');
            itemsContainer.className = 'checklist-items';

            sectionData.items.forEach((item, index) => {
                const itemId = `${partKey}-${sectionKey}-${index}`;
                const itemElement = this.createItemElement(item, itemId);
                itemsContainer.appendChild(itemElement);
            });

            sectionDiv.appendChild(itemsContainer);

            // 섹션 토글 이벤트
            const header = sectionDiv.querySelector('.subsection-header');
            header.addEventListener('click', () => {
                const items = sectionDiv.querySelector('.checklist-items');
                const isVisible = items.style.maxHeight !== '0px' && items.style.maxHeight !== '';
                
                if (isVisible) {
                    items.style.maxHeight = '0px';
                    items.style.opacity = '0';
                    items.style.padding = '0';
                    header.querySelector('.toggle-icon').style.transform = 'rotate(-90deg)';
                } else {
                    items.style.maxHeight = items.scrollHeight + 'px';
                    items.style.opacity = '1';
                    items.style.padding = '';
                    header.querySelector('.toggle-icon').style.transform = 'rotate(0deg)';
                }
            });
        }

        return sectionDiv;
    }

    createSubsectionElement(subsectionData, partKey, sectionKey, subKey) {
        const subsectionDiv = document.createElement('div');
        subsectionDiv.style.borderLeft = '2px solid #e2e8f0';
        subsectionDiv.style.marginLeft = '20px';
        subsectionDiv.style.marginBottom = '15px';

        subsectionDiv.innerHTML = `
            <div style="background: #f8fafc; padding: 10px 15px; border-bottom: 1px solid #e2e8f0;">
                <div style="font-weight: 600; color: #2d3748; margin-bottom: 5px;">${subsectionData.title}</div>
                ${subsectionData.description ? `<div style="font-size: 0.85rem; color: #718096;">${subsectionData.description}</div>` : ''}
            </div>
        `;

        const itemsContainer = document.createElement('div');

        subsectionData.items.forEach((item, index) => {
            const itemId = `${partKey}-${sectionKey}-${subKey}-${index}`;
            const itemElement = this.createItemElement(item, itemId);
            itemsContainer.appendChild(itemElement);
        });

        subsectionDiv.appendChild(itemsContainer);
        return subsectionDiv;
    }

    createItemElement(itemText, itemId) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checklist-item';
        
        const isChecked = this.manager.isChecked(itemId);
        if (isChecked) {
            itemDiv.classList.add('checked');
        }

        itemDiv.innerHTML = `
            <label class="custom-checkbox">
                <input type="checkbox" ${isChecked ? 'checked' : ''} data-id="${itemId}">
                <span class="checkmark"></span>
            </label>
            <div class="item-text">${itemText}</div>
        `;

        // 체크박스 이벤트
        const checkbox = itemDiv.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', (e) => {
            this.manager.toggleItem(itemId);
            itemDiv.classList.toggle('checked', e.target.checked);
            this.updateProgress();
        });

        // 텍스트 클릭 시에도 체크박스 토글
        itemDiv.addEventListener('click', (e) => {
            if (e.target.type !== 'checkbox') {
                checkbox.click();
            }
        });

        return itemDiv;
    }

    updateProgress() {
        const progress = this.manager.getProgressData();
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        progressFill.style.width = progress.percentage + '%';
        progressText.textContent = `${progress.percentage}% (${progress.checked}/${progress.total})`;
    }

    showJsonModal() {
        const checkedItems = this.manager.getCheckedItemsData();
        
        if (checkedItems.length === 0) {
            this.showToast('선택된 항목이 없습니다');
            return;
        }

        const exportData = {
            timestamp: new Date().toISOString(),
            totalSelected: checkedItems.length,
            totalItems: this.manager.allItems.length,
            completionRate: `${Math.round((checkedItems.length / this.manager.allItems.length) * 100)}%`,
            selectedItems: checkedItems
        };

        document.getElementById('modalTitle').textContent = '선택된 항목 JSON 데이터';
        document.getElementById('jsonOutput').value = JSON.stringify(exportData, null, 2);
        document.getElementById('modal').classList.add('show');
    }

    hideModal() {
        document.getElementById('modal').classList.remove('show');
    }

    async copyToClipboard() {
        const jsonOutput = document.getElementById('jsonOutput');
        
        try {
            await navigator.clipboard.writeText(jsonOutput.value);
            this.showToast('JSON 데이터가 클립보드에 복사되었습니다! 이제 관리자에게 전달하세요 📋');
            this.hideModal();
        } catch (err) {
            // Fallback for older browsers
            jsonOutput.select();
            document.execCommand('copy');
            this.showToast('JSON 데이터가 클립보드에 복사되었습니다! 이제 관리자에게 전달하세요 📋');
            this.hideModal();
        }
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // 비밀 명령어 설정
    setupSecretCommand() {
        let secretSequence = '';
        const SECRET_CODE = 'admin123'; // 비밀 명령어
        let resetTimer;

        document.addEventListener('keydown', (e) => {
            // 입력 필드에 포커스가 있으면 무시
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            secretSequence += e.key.toLowerCase();
            
            // 타이머 리셋 (3초 후 시퀀스 초기화)
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                secretSequence = '';
            }, 3000);

            // 비밀 명령어 확인
            if (secretSequence.includes(SECRET_CODE)) {
                secretSequence = '';
                this.showJsonInputModal();
            }

            // 시퀀스가 너무 길어지면 초기화
            if (secretSequence.length > SECRET_CODE.length + 5) {
                secretSequence = '';
            }
        });

        // 더블클릭으로도 열 수 있게 (모바일 대응)
        let clickCount = 0;
        document.querySelector('.header').addEventListener('click', () => {
            clickCount++;
            if (clickCount === 5) {
                clickCount = 0;
                this.showJsonInputModal();
            }
            setTimeout(() => {
                if (clickCount > 0) clickCount--;
            }, 1000);
        });
    }

    // JSON 입력 모달 표시
    showJsonInputModal() {
        document.getElementById('jsonInputModal').classList.add('show');
        document.getElementById('jsonInput').value = '';
        document.getElementById('jsonLoadResult').style.display = 'none';
        this.showToast('관리자 모드가 활성화되었습니다');
    }

    // JSON 입력 모달 숨기기
    hideJsonInputModal() {
        document.getElementById('jsonInputModal').classList.remove('show');
    }

    // JSON 데이터 불러오기
    loadJsonData() {
        const jsonInput = document.getElementById('jsonInput').value.trim();
        const resultDiv = document.getElementById('jsonLoadResult');
        
        if (!jsonInput) {
            this.showResult('JSON 데이터를 입력해주세요.', 'error');
            return;
        }

        try {
            const data = JSON.parse(jsonInput);
            
            // 데이터 유효성 검사
            if (!data.selectedItems || !Array.isArray(data.selectedItems)) {
                throw new Error('올바른 형식의 체크리스트 JSON이 아닙니다.');
            }

            // 기존 선택 초기화
            this.manager.checkedItems = {};

            // 새로운 선택 항목 적용
            let loadedCount = 0;
            let notFoundCount = 0;

            data.selectedItems.forEach(item => {
                if (item.id && this.manager.allItems.find(ai => ai.id === item.id)) {
                    this.manager.checkedItems[item.id] = true;
                    loadedCount++;
                } else {
                    notFoundCount++;
                }
            });

            // 상태 저장 및 UI 업데이트
            this.manager.saveCheckedItems();
            this.renderChecklist();
            this.updateProgress();

            // 결과 표시
            let resultMessage = `✅ ${loadedCount}개 항목을 성공적으로 불러왔습니다.`;
            if (notFoundCount > 0) {
                resultMessage += `\n⚠️ ${notFoundCount}개 항목을 찾을 수 없었습니다.`;
            }

            this.showResult(resultMessage, 'success');
            
            // 3초 후 모달 자동 닫기
            setTimeout(() => {
                this.hideJsonInputModal();
            }, 3000);

        } catch (error) {
            console.error('JSON 파싱 오류:', error);
            this.showResult(`❌ JSON 형식이 올바르지 않습니다: ${error.message}`, 'error');
        }
    }

    // 모든 선택 초기화
    clearAllSelections() {
        if (confirm('정말로 모든 선택을 초기화하시겠습니까?')) {
            this.manager.checkedItems = {};
            this.manager.saveCheckedItems();
            this.renderChecklist();
            this.updateProgress();
            this.showResult('✅ 모든 선택이 초기화되었습니다.', 'success');
        }
    }

    // 결과 메시지 표시
    showResult(message, type) {
        const resultDiv = document.getElementById('jsonLoadResult');
        resultDiv.style.display = 'block';
        resultDiv.className = type === 'success' ? 'alert-success' : 'alert-error';
        resultDiv.textContent = message;
    }
}

// DOM이 로드되면 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    window.checklistApp = new ChecklistApp();
});