import svgcaptcha from 'svg-captcha';
export class CaptchaService {
    generatecaptcha(req) {
        const captcha = svgcaptcha.createMathExpr({
            mathMin: 1,
            mathMax: 9,
            mathOperator: '+',
            color: true,
            background: '#585052',
            fontSize: 40,
            width: 150,
            height: 40
        });
        req.session.captcha = {
            value: captcha.text,
            expireat: Date.now() + 60000
        };
        return captcha.data;
    }
}
//# sourceMappingURL=captchaservice.js.map