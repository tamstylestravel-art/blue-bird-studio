const fs = require('fs');
let html = fs.readFileSync('C:/Users/NUENG/AppData/Roaming/Adobe/CEP/extensions/blue-bird-composer/index.html', 'utf8');

const modalsHTML = \
      <!-- Update Prompt Modal (Hidden by default) -->
      <div id="update-prompt-modal" class="auth-overlay" style="display: none; z-index: 10000; background: rgba(10,10,10,0.95); opacity: 0; transition: opacity 0.3s ease; justify-content: center; align-items: center;">
          <div class="auth-box" style="width: 420px; text-align: center; padding: 30px 25px;">
              
              <h2 class="auth-title" style="color: #fff; margin-bottom: 10px; font-size: 20px;">อัปเดตเวอร์ชันใหม่!</h2>
              <p id="update-prompt-version" style="color: #0ea5e9; font-size: 16px; font-weight: 500; margin-bottom: 15px;">vX.X.X Available</p>
              <p class="auth-subtitle" style="margin-bottom: 25px; line-height: 1.5;">ทีมงานได้ปล่อยอัปเดตใหม่เพื่อประสิทธิภาพที่ดีขึ้นและฟีเจอร์ใหม่ๆ คุณต้องการดาวน์โหลดและติดตั้งเดี๋ยวนี้เลยหรือไม่?</p>
              
              <div style="display: flex; gap: 10px; justify-content: center;">
                  <button id="btn-update-skip" style="flex: 1; padding: 12px; border-radius: 8px; border: 1px solid #f59e0b; background: transparent; color: #f59e0b; cursor: pointer; font-family: 'Mitr', sans-serif; transition: 0.2s; box-shadow: 0 0 15px rgba(245, 158, 11, 0.4);" onmouseover="this.style.background='rgba(245, 158, 11, 0.1)'; this.style.boxShadow='0 0 20px rgba(245, 158, 11, 0.6)'" onmouseout="this.style.background='transparent'; this.style.boxShadow='0 0 15px rgba(245, 158, 11, 0.4)'">เลื่อนอัปเดตไปก่อน</button>
                  <button id="btn-update-now" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: #0ea5e9; color: #fff; font-weight: 500; cursor: pointer; font-family: 'Mitr', sans-serif; transition: 0.2s; box-shadow: 0 0 15px rgba(14, 165, 233, 0.6);" onmouseover="this.style.background='#0284c7'; this.style.boxShadow='0 0 20px rgba(14, 165, 233, 0.8)'" onmouseout="this.style.background='#0ea5e9'; this.style.boxShadow='0 0 15px rgba(14, 165, 233, 0.6)'">อัปเดตทันที</button>
              </div>
          </div>
      </div>
      
      <!-- What's New Modal -->
      <div id="whats-new-modal" class="auth-overlay" style="display: none; z-index: 10000; background: rgba(10,10,10,0.95); opacity: 0; transition: opacity 0.3s ease; justify-content: center; align-items: center;">
          <div class="auth-box" style="width: 450px; text-align: left; padding: 25px;">
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 15px;">
                  <h2 style="color: #facc15; margin: 0; display: flex; align-items: center; gap: 10px;">🚀 What's New (อัปเดตล่าสุด)</h2>
                  <button onclick="closeWhatsNew()" style="background: none; border: none; color: #888; cursor: pointer; font-size: 18px;">✕</button>
              </div>
              
              <div style="color: #ddd; font-size: 14px; line-height: 1.6; max-height: 300px; overflow-y: auto; padding-right: 10px;">
                  <div style="margin-bottom: 15px;">
                      <strong id="whats-new-version" style="color: #0ea5e9;">🚀 Version 1.0.0 (Latest)</strong>
                      <ul style="margin-top: 5px; padding-left: 20px; color: #bbb;">
                          <li>ทดลองแก้ปัญหากับสระ 🚀</li>
                      </ul>
                  </div>
              </div>
          </div>
      </div>
\;

html = html.replace('<!-- Login Modal -->', modalsHTML + '\n      <!-- Login Modal -->');
fs.writeFileSync('C:/Users/NUENG/AppData/Roaming/Adobe/CEP/extensions/blue-bird-composer/index.html', html, 'utf8');
