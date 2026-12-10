"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = __importDefault(require("../../core/client"));
const request_1 = __importDefault(require("../../core/request"));
/**
 * This client is used to call actions of **ipv6gw** service
 */
class Ipv6gwClient extends client_1.default {
    constructor({ config, credential, }) {
        super({ config, credential });
    }
    /**
     * AllocateIpv6InternetBandwidth - 分配ipv6公网带宽
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/allocate_ipv6_internet_bandwidth
     */
    allocateIpv6InternetBandwidth(request) {
        const args = Object.assign({ Action: 'AllocateIpv6InternetBandwidth' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * CreateIpv6Gateway - 创建ipv6网关
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/create_ipv6_gateway
     */
    createIpv6Gateway(request) {
        const args = Object.assign({ Action: 'CreateIpv6Gateway' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DeleteIpv6Gateway - 删除ipv6网关
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/delete_ipv6_gateway
     */
    deleteIpv6Gateway(request) {
        const args = Object.assign({ Action: 'DeleteIpv6Gateway' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DeleteIpv6InternetBandwidth - 删除ipv6公网带宽
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/delete_ipv6_internet_bandwidth
     */
    deleteIpv6InternetBandwidth(request) {
        const args = Object.assign({ Action: 'DeleteIpv6InternetBandwidth' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DescribeIpv6GatewayAttribute - 查看指定ipv6网关详情, 该接口仅返回能开启公网带宽的ipv6信息
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/describe_ipv6_gateway_attribute
     */
    describeIpv6GatewayAttribute(request) {
        const args = Object.assign({ Action: 'DescribeIpv6GatewayAttribute' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DescribeIpv6Gateways - ipv6网关列表
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/describe_ipv6_gateways
     */
    describeIpv6Gateways(request) {
        const args = Object.assign({ Action: 'DescribeIpv6Gateways' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * ModifyIpv6InternetBandwidth - 修改ipv6公网带宽值
     *
     * See also: https://docs.ucloud.cn/api/ipv6gw-api/modify_ipv6_internet_bandwidth
     */
    modifyIpv6InternetBandwidth(request) {
        const args = Object.assign({ Action: 'ModifyIpv6InternetBandwidth' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
}
exports.default = Ipv6gwClient;
