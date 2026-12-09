"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = __importDefault(require("../../core/client"));
const request_1 = __importDefault(require("../../core/request"));
/**
 * This client is used to call actions of **nlb** service
 */
class NLBClient extends client_1.default {
    constructor({ config, credential, }) {
        super({ config, credential });
    }
    /**
     * AddNLBTargets - 给监听器添加后端服务节点
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/add_nlb_targets
     */
    addNLBTargets(request) {
        const args = Object.assign({ Action: 'AddNLBTargets' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * CreateNLBListener - 创建监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/create_nlb_listener
     */
    createNLBListener(request) {
        const args = Object.assign({ Action: 'CreateNLBListener' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * CreateNetworkLoadBalancer - 创建网络型负载均衡
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/create_network_load_balancer
     */
    createNetworkLoadBalancer(request) {
        const args = Object.assign({ Action: 'CreateNetworkLoadBalancer' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DeleteNLBListener - 删除一个网络型负载均衡监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/delete_nlb_listener
     */
    deleteNLBListener(request) {
        const args = Object.assign({ Action: 'DeleteNLBListener' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DeleteNetworkLoadBalancer - 删除负载均衡实例
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/delete_network_load_balancer
     */
    deleteNetworkLoadBalancer(request) {
        const args = Object.assign({ Action: 'DeleteNetworkLoadBalancer' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DescribeNLBListeners - 描述监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/describe_nlb_listeners
     */
    describeNLBListeners(request) {
        const args = Object.assign({ Action: 'DescribeNLBListeners' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * DescribeNetworkLoadBalancers - 描述负载均衡实例
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/describe_network_load_balancers
     */
    describeNetworkLoadBalancers(request) {
        const args = Object.assign({ Action: 'DescribeNetworkLoadBalancers' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * GetNetworkLoadBalancerPrice - 获取负载均衡价格
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/get_network_load_balancer_price
     */
    getNetworkLoadBalancerPrice(request) {
        const args = Object.assign({ Action: 'GetNetworkLoadBalancerPrice' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * RemoveNLBTargets - 删除后端服务节点
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/remove_nlb_targets
     */
    removeNLBTargets(request) {
        const args = Object.assign({ Action: 'RemoveNLBTargets' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * UpdateNLBListenerAttribute - 更新监听器属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_nlb_listener_attribute
     */
    updateNLBListenerAttribute(request) {
        const args = Object.assign({ Action: 'UpdateNLBListenerAttribute' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * UpdateNLBTargetsAttribute - 更新后端服务节点属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_nlb_targets_attribute
     */
    updateNLBTargetsAttribute(request) {
        const args = Object.assign({ Action: 'UpdateNLBTargetsAttribute' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
    /**
     * UpdateNetworkLoadBalancerAttribute - 更新负载均衡实例属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_network_load_balancer_attribute
     */
    updateNetworkLoadBalancerAttribute(request) {
        const args = Object.assign({ Action: 'UpdateNetworkLoadBalancerAttribute' }, (request || {}));
        return this.invoke(new request_1.default(args)).then((resp) => resp.toObject());
    }
}
exports.default = NLBClient;
