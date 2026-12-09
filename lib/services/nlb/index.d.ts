import Client from '../../core/client';
import { ConfigOptions } from '../../core/config';
import { CredentialOptions } from '../../core/credential';
/**
 * This client is used to call actions of **nlb** service
 */
export default class NLBClient extends Client {
    constructor({ config, credential, }: {
        config: ConfigOptions;
        credential: CredentialOptions;
    });
    /**
     * AddNLBTargets - 给监听器添加后端服务节点
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/add_nlb_targets
     */
    addNLBTargets(request?: AddNLBTargetsRequest): Promise<AddNLBTargetsResponse>;
    /**
     * CreateNLBListener - 创建监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/create_nlb_listener
     */
    createNLBListener(request?: CreateNLBListenerRequest): Promise<CreateNLBListenerResponse>;
    /**
     * CreateNetworkLoadBalancer - 创建网络型负载均衡
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/create_network_load_balancer
     */
    createNetworkLoadBalancer(request?: CreateNetworkLoadBalancerRequest): Promise<CreateNetworkLoadBalancerResponse>;
    /**
     * DeleteNLBListener - 删除一个网络型负载均衡监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/delete_nlb_listener
     */
    deleteNLBListener(request?: DeleteNLBListenerRequest): Promise<DeleteNLBListenerResponse>;
    /**
     * DeleteNetworkLoadBalancer - 删除负载均衡实例
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/delete_network_load_balancer
     */
    deleteNetworkLoadBalancer(request?: DeleteNetworkLoadBalancerRequest): Promise<DeleteNetworkLoadBalancerResponse>;
    /**
     * DescribeNLBListeners - 描述监听器
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/describe_nlb_listeners
     */
    describeNLBListeners(request?: DescribeNLBListenersRequest): Promise<DescribeNLBListenersResponse>;
    /**
     * DescribeNetworkLoadBalancers - 描述负载均衡实例
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/describe_network_load_balancers
     */
    describeNetworkLoadBalancers(request?: DescribeNetworkLoadBalancersRequest): Promise<DescribeNetworkLoadBalancersResponse>;
    /**
     * GetNetworkLoadBalancerPrice - 获取负载均衡价格
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/get_network_load_balancer_price
     */
    getNetworkLoadBalancerPrice(request?: GetNetworkLoadBalancerPriceRequest): Promise<GetNetworkLoadBalancerPriceResponse>;
    /**
     * RemoveNLBTargets - 删除后端服务节点
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/remove_nlb_targets
     */
    removeNLBTargets(request?: RemoveNLBTargetsRequest): Promise<RemoveNLBTargetsResponse>;
    /**
     * UpdateNLBListenerAttribute - 更新监听器属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_nlb_listener_attribute
     */
    updateNLBListenerAttribute(request?: UpdateNLBListenerAttributeRequest): Promise<UpdateNLBListenerAttributeResponse>;
    /**
     * UpdateNLBTargetsAttribute - 更新后端服务节点属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_nlb_targets_attribute
     */
    updateNLBTargetsAttribute(request?: UpdateNLBTargetsAttributeRequest): Promise<UpdateNLBTargetsAttributeResponse>;
    /**
     * UpdateNetworkLoadBalancerAttribute - 更新负载均衡实例属性
     *
     * See also: https://docs.ucloud.cn/api/nlb-api/update_network_load_balancer_attribute
     */
    updateNetworkLoadBalancerAttribute(request?: UpdateNetworkLoadBalancerAttributeRequest): Promise<UpdateNetworkLoadBalancerAttributeResponse>;
}
/**
 * AddNLBTargets - 给监听器添加后端服务节点
 */
export interface AddNLBTargetsRequest {
    /**
     * 负载均衡实例的ID。
     */
    NLBId: string;
    /**
     * 监听器的ID。
     */
    ListenerId: string;
    /**
     *
     */
    Targets?: {
        /**
         * 服务节点的类型。限定枚举值："UHost" / "UNI"/"UPM"/"IP"，默认值："UHost"；非IP类型，如果该资源有多个IP，将只能添加主IP；非IP类型，展示时，会显示相关资源信息，IP类型只展示IP信息。
         */
        ResourceType?: string;
        /**
         * 服务节点的资源ID。在非IP类型时，必传
         */
        ResourceId?: string;
        /**
         * 服务节点的资源名称
         */
        ResourceName?: string;
        /**
         * 服务节点的VPC资源ID。在IP类型时，必传
         */
        VPCId?: string;
        /**
         * 服务节点的子网资源ID。
         */
        SubnetId?: string;
        /**
         * 服务节点的IP。在IP类型时，必传
         */
        ResourceIP?: string;
        /**
         * 服务节点的端口，限定取值：[1-65535]
         */
        Port?: number;
        /**
         * 服务节点的权重。限定取值：[1-100]，默认值1；仅在加权轮询、加权最小连接数算法时有效
         */
        Weight?: number;
        /**
         * 服务节点是否启用
         */
        Enabled?: boolean;
        /**
         * 服务节点所在地域
         */
        Region?: string;
    }[];
}
/**
 * AddNLBTargets - 给监听器添加后端服务节点
 */
export interface AddNLBTargetsResponse {
    /**
     *
     */
    Targets: {
        /**
         * 服务节点所在地域
         */
        Region?: string;
        /**
         * 服务节点的类型
         */
        ResourceType?: string;
        /**
         * 服务节点的资源ID。在非IP类型时，必传
         */
        ResourceId?: string;
        /**
         * 服务节点的资源名称
         */
        ResourceName?: string;
        /**
         * 服务节点的VPC资源ID。在IP类型时，必传
         */
        VPCId?: string;
        /**
         * 服务节点的子网资源ID。在IP类型时，必传
         */
        SubnetId?: string;
        /**
         * 服务节点的IP。在IP类型时，必传
         */
        ResourceIP?: string;
        /**
         * 服务节点的端口
         */
        Port?: number;
        /**
         * 服务节点的权重。支持更新
         */
        Weight?: number;
        /**
         * 服务节点是否开启
         */
        Enabled?: boolean;
        /**
         * 服务节点的标识 ID说明：添加服务节点的时候无需传更新服务节点属性时必传
         */
        Id?: string;
        /**
         * 服务节点的健康检查状态说明：描述服务节点信息时显示限定枚举值："Healthy"/"Unhealthy"
         */
        State?: string;
    }[];
}
/**
 * CreateNLBListener - 创建监听器
 */
export interface CreateNLBListenerRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 监听协议限定取值："TCP"/"UDP"
     */
    Protocol: string;
    /**
     *
     */
    HealthCheckConfig?: {
        /**
         * 健康检查探测端口 说明： 限定取值：[1-65535]，Ping 探测下，端口可填 0
         */
        Port: number;
        /**
         * 是否开启健康检查功能。暂时不支持关闭，默认 true
         */
        Enabled?: boolean;
        /**
         * 健康检查方式 限定取值："Port"/"UDP"/"Ping" 默认值：“Port”，Ping 只允许 UDP 协议监听器设置
         */
        Type?: string;
        /**
         * UDP" 检查模式的请求字符串
         */
        ReqMsg?: string;
        /**
         * "UDP" 检查模式的预期响应字符串
         */
        ResMsg?: string;
    };
    /**
     * 监听器的名称限定字符长度：[1-255]限定特殊字符，仅支持：-_.默认值：listener
     */
    Name?: string;
    /**
     * 监听器的备注信息限定字符长度：[0-255]
     */
    Remark?: string;
    /**
     * 端口范围的起始端口限定取值：[1-65535]默认值 1
     */
    StartPort?: number;
    /**
     * 端口范围的结束端口限定取值：[1-65535]取值不小于起始端口默认值 65535
     */
    EndPort?: number;
    /**
     * 负载均衡算法限定取值："RoundRobin"/"SourceHash"/"LeastConn"/"WeightLeastConn "/"WeightRoundRobin"默认值 "RoundRobin"
     */
    Scheduler?: string;
    /**
     * 会话保持超时时间。单位：秒限定取值：[60-900]，0 表示不开启会话保持默认值60
     */
    StickinessTimeout?: number;
    /**
     * 传递源 IP 方法。限定取值："" / "None" / "Toa"/"ProxyProto"，空字符串和 None 代表关闭。
     */
    ForwardSrcIPMethod?: string;
}
/**
 * CreateNLBListener - 创建监听器
 */
export interface CreateNLBListenerResponse {
    /**
     * 监听器的ID
     */
    ListenerId: string;
}
/**
 * CreateNetworkLoadBalancer - 创建网络型负载均衡
 */
export interface CreateNetworkLoadBalancerRequest {
    /**
     * 载均衡实例所属的VPC资源ID
     */
    VPCId: string;
    /**
     * 负载均衡实例所属的子网资源ID
     */
    SubnetId: string;
    /**
     * API 版本，限定取值 "v1.0"/"v2.0"，默认值："v2.0"
     */
    ApiVersion?: string;
    /**
     * 负载均衡实例所属的业务组ID
     */
    Tag?: string;
    /**
     * 负载均衡实例的名称限定字符长度：[1-255]限定特殊字符，仅支持：-_.默认值：nlb
     */
    Name?: string;
    /**
     * 负载均衡实例的备注信息限定字符长度：[0-255]
     */
    Remark?: string;
    /**
     * 负载均衡实例的IP协议，限定取值："IPv4"/"IPv6"/"DualStack"，默认值："IPv4"
     */
    IPVersion?: string;
    /**
     * 付费模式，限定取值："Dynamic"/"Month"/"Year"
     */
    ChargeType?: string;
    /**
     * 购买的时长，ChargeType = "Month"，Quantity = 0 代表购买到月底，其余情况必须赋值
     */
    Quantity?: number;
    /**
     * 安全规则类型，支持不绑定，限定取值 " "/"SecGroup"
     */
    SecurityMode?: string;
    /**
     *
     */
    SecGroups?: {
        /**
         * 安全规则选择 SecGroup 后，改值必须填入，为安全组ID
         */
        SecGroupId?: string;
        /**
         * 安全规则选择 SecGroup 后，改值必须填入，为安全组名称
         */
        Name?: string;
        /**
         * 安全规则选择 SecGroup 后，改值必须填入，为安全组优先级，限定取值 [1, 5]，数值越小优先级越高
         */
        Priority?: number;
    }[];
    /**
     * 代金券code
     */
    CouponId?: string;
}
/**
 * CreateNetworkLoadBalancer - 创建网络型负载均衡
 */
export interface CreateNetworkLoadBalancerResponse {
    /**
     * 返回的NLBId
     */
    NLBId: string;
}
/**
 * DeleteNLBListener - 删除一个网络型负载均衡监听器
 */
export interface DeleteNLBListenerRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 监听器的ID
     */
    ListenerId: string;
}
/**
 * DeleteNLBListener - 删除一个网络型负载均衡监听器
 */
export interface DeleteNLBListenerResponse {
}
/**
 * DeleteNetworkLoadBalancer - 删除负载均衡实例
 */
export interface DeleteNetworkLoadBalancerRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 删除NLB时释放绑定的EIP
     */
    ReleaseEIP?: boolean;
}
/**
 * DeleteNetworkLoadBalancer - 删除负载均衡实例
 */
export interface DeleteNetworkLoadBalancerResponse {
}
/**
 * DescribeNLBListeners - 描述监听器
 */
export interface DescribeNLBListenersRequest {
    /**
     * 负载均衡实例的ID。未指定 ListenerId ，则描述指定的 LoadBalancerId 下的所有监听器
     */
    NLBId: string;
    /**
     * 监听器的ID
     */
    ListenerId?: string;
    /**
     * 限制返回的监听器数量
     */
    Limit?: number;
    /**
     * 设置监听器的偏移量
     */
    Offset?: number;
}
/**
 * DescribeNLBListeners - 描述监听器
 */
export interface DescribeNLBListenersResponse {
    /**
     * 全部个数
     */
    TotalCount: number;
    /**
     * 返回的监听器列表
     */
    Listeners: {
        /**
         * 监听器的ID
         */
        ListenerId?: string;
        /**
         * 监听器的名称
         */
        Name?: string;
        /**
         * 监听器的备注信息
         */
        Remark?: string;
        /**
         * 端口范围的起始端口
         */
        StartPort?: number;
        /**
         * 端口范围的结束端口
         */
        EndPort?: number;
        /**
         * 监听协议，限定取值："TCP"/"UDP"
         */
        Protocol?: string;
        /**
         * 负载均衡算法，限定取值："RoundRobin"/"SourceHash"/"LeastConn"/"WeightLeastConn "/"WeightRoundRobin "
         */
        Scheduler?: string;
        /**
         * 会话保持超时时间。单位：秒，0表示不开启会话保持
         */
        StickinessTimeout?: number;
        /**
         * 传递源 IP 方法。限定取值："" / "None" / "Toa"/"ProxyProto"，空字符串和 None 代表关闭。
         */
        ForwardSrcIPMethod?: string;
        /**
         * 健康检查相关配置
         */
        HealthCheckConfig?: {
            /**
             * 是否开启健康检查功能。
             */
            Enabled?: boolean;
            /**
             * 健康检查探测端口说明：限定取值：[1-65535]
             */
            Port?: number;
            /**
             * 健康检查方式限定取值："Port"/"UDP"/"Ping" /"HTTP"默认值：“Port”
             */
            Type?: string;
            /**
             * 健康检查间隔时间限定取值：[1-60] 单位秒默认 2s
             */
            Interval?: number;
            /**
             * 健康检查最小成功数限定取值：[1-10] 默认 3
             */
            MinSuccess?: number;
            /**
             * 健康检查最大失败数限定取值：[1-10] 默认 3
             */
            MaxFail?: number;
            /**
             * UDP" 检查模式的请求字符串"HTTP" 检查模式的请求 json 字符串
             */
            ReqMsg?: string;
            /**
             * "UDP" 检查模式的预期响应字符串"HTTP" 检查模式的响应状态码
             */
            ResMsg?: string;
        };
        /**
         * 服务节点信息
         */
        Targets?: {
            /**
             * 服务节点所在地域
             */
            Region?: string;
            /**
             * 服务节点的类型
             */
            ResourceType?: string;
            /**
             * 服务节点的资源ID。在非IP类型时，必传
             */
            ResourceId?: string;
            /**
             * 服务节点的资源名称
             */
            ResourceName?: string;
            /**
             * 服务节点的VPC资源ID。在IP类型时，必传
             */
            VPCId?: string;
            /**
             * 服务节点的子网资源ID。在IP类型时，必传
             */
            SubnetId?: string;
            /**
             * 服务节点的IP。在IP类型时，必传
             */
            ResourceIP?: string;
            /**
             * 服务节点的端口
             */
            Port?: number;
            /**
             * 服务节点的权重。支持更新
             */
            Weight?: number;
            /**
             * 服务节点是否开启
             */
            Enabled?: boolean;
            /**
             * 服务节点的标识 ID说明：添加服务节点的时候无需传更新服务节点属性时必传
             */
            Id?: string;
            /**
             * 服务节点的健康检查状态说明：描述服务节点信息时显示限定枚举值："Healthy"/"Unhealthy"
             */
            State?: string;
        }[];
        /**
         * listener 健康状态，"Healthy"/"Unhealthy"/"PartialHealth"/"None"
         */
        State?: string;
        /**
         * 是否开启删除保护
         */
        DeletionProtection?: boolean;
    }[];
}
/**
 * DescribeNetworkLoadBalancers - 描述负载均衡实例
 */
export interface DescribeNetworkLoadBalancersRequest {
    /**
     * 是否获取监听器和后端服务节点的详细信息
     */
    ShowDetail?: boolean;
    /**
     * 负载均衡实例的ID，数组
     */
    NLBIds?: string[];
    /**
     * 限定所在的VPC
     */
    VPCId?: string;
    /**
     * 限定所在的子网
     */
    SubnetId?: string;
    /**
     * 数据偏移量，默认为0
     */
    Offset?: number;
    /**
     * 数据分页值，默认为100
     */
    Limit?: number;
}
/**
 * DescribeNetworkLoadBalancers - 描述负载均衡实例
 */
export interface DescribeNetworkLoadBalancersResponse {
    /**
     * 满足条件的负载均衡实例总数
     */
    TotalCount: number;
    /**
     * 返回的负载均衡实例列表
     */
    NLBs: {
        /**
         * 负载均衡实例的ID
         */
        NLBId?: string;
        /**
         * 负载均衡实例的名称
         */
        Name?: string;
        /**
         * 负载均衡实例所属的业务组ID
         */
        Tag?: string;
        /**
         * 负载均衡实例的备注信息
         */
        Remark?: string;
        /**
         * 负载均衡实例支持的IP协议版本
         */
        IPVersion?: string;
        /**
         * 负载均衡实例所属的VPC资源ID
         */
        VPCId?: string;
        /**
         * 负载均衡实例所属的子网资源ID
         */
        SubnetId?: string;
        /**
         * 绑定的IP信息
         */
        IPInfos?: {
            /**
             * 唯一标识 ID
             */
            Id?: string;
            /**
             * IP 地址
             */
            IP?: string;
            /**
             * IP 类型，1（前向 IP）/ 2（后向 IP）
             */
            Type?: number;
            /**
             * IP协议版本，限定枚举值："IPv4" / "IPv6"
             */
            IPVersion?: string;
            /**
             * 网络模式，限定枚举值："Internet" / "Intranet"
             */
            AddressType?: string;
            /**
             * 外网IP的运营商信息，限定枚举值："Telecom" / "Unicom"/"International"/"Bgp"/"Duplet"/"BGPPro"/"China-mobile"/"Anycast"
             */
            OperatorName?: string;
            /**
             * 带宽类型，限定枚举值：0（普通带宽）/ 1（共享带宽）
             */
            BandwidthType?: number;
            /**
             * 带宽值。单位 M
             */
            Bandwidth?: number;
        }[];
        /**
         * 负载均衡实例的转发模式
         */
        ForwardingMode?: string;
        /**
         * 付费模式
         */
        ChargeType?: string;
        /**
         * 有效期（计费）
         */
        PurchaseValue?: number;
        /**
         * 负载均衡实例创建时间。格式为 Unix Timestamp
         */
        CreateTime?: number;
        /**
         *
         */
        Listeners?: {
            /**
             * 监听器的ID
             */
            ListenerId?: string;
            /**
             * 监听器的名称
             */
            Name?: string;
            /**
             * 监听器的备注信息
             */
            Remark?: string;
            /**
             * 端口范围的起始端口
             */
            StartPort?: number;
            /**
             * 端口范围的结束端口
             */
            EndPort?: number;
            /**
             * 监听协议，限定取值："TCP"/"UDP"
             */
            Protocol?: string;
            /**
             * 负载均衡算法，限定取值："RoundRobin"/"SourceHash"/"LeastConn"/"WeightLeastConn "/"WeightRoundRobin "
             */
            Scheduler?: string;
            /**
             * 会话保持超时时间。单位：秒，0表示不开启会话保持
             */
            StickinessTimeout?: number;
            /**
             * 传递源 IP 方法。限定取值："" / "None" / "Toa"/"ProxyProto"，空字符串和 None 代表关闭。
             */
            ForwardSrcIPMethod?: string;
            /**
             * 健康检查相关配置
             */
            HealthCheckConfig?: {
                /**
                 * 是否开启健康检查功能。
                 */
                Enabled?: boolean;
                /**
                 * 健康检查探测端口说明：限定取值：[1-65535]
                 */
                Port?: number;
                /**
                 * 健康检查方式限定取值："Port"/"UDP"/"Ping" /"HTTP"默认值：“Port”
                 */
                Type?: string;
                /**
                 * 健康检查间隔时间限定取值：[1-60] 单位秒默认 2s
                 */
                Interval?: number;
                /**
                 * 健康检查最小成功数限定取值：[1-10] 默认 3
                 */
                MinSuccess?: number;
                /**
                 * 健康检查最大失败数限定取值：[1-10] 默认 3
                 */
                MaxFail?: number;
                /**
                 * UDP" 检查模式的请求字符串"HTTP" 检查模式的请求 json 字符串
                 */
                ReqMsg?: string;
                /**
                 * "UDP" 检查模式的预期响应字符串"HTTP" 检查模式的响应状态码
                 */
                ResMsg?: string;
            };
            /**
             * 服务节点信息
             */
            Targets?: {
                /**
                 * 服务节点所在地域
                 */
                Region?: string;
                /**
                 * 服务节点的类型
                 */
                ResourceType?: string;
                /**
                 * 服务节点的资源ID。在非IP类型时，必传
                 */
                ResourceId?: string;
                /**
                 * 服务节点的资源名称
                 */
                ResourceName?: string;
                /**
                 * 服务节点的VPC资源ID。在IP类型时，必传
                 */
                VPCId?: string;
                /**
                 * 服务节点的子网资源ID。在IP类型时，必传
                 */
                SubnetId?: string;
                /**
                 * 服务节点的IP。在IP类型时，必传
                 */
                ResourceIP?: string;
                /**
                 * 服务节点的端口
                 */
                Port?: number;
                /**
                 * 服务节点的权重。支持更新
                 */
                Weight?: number;
                /**
                 * 服务节点是否开启
                 */
                Enabled?: boolean;
                /**
                 * 服务节点的标识 ID说明：添加服务节点的时候无需传更新服务节点属性时必传
                 */
                Id?: string;
                /**
                 * 服务节点的健康检查状态说明：描述服务节点信息时显示限定枚举值："Healthy"/"Unhealthy"
                 */
                State?: string;
            }[];
            /**
             * listener 健康状态，"Healthy"/"Unhealthy"/"PartialHealth"/"None"
             */
            State?: string;
            /**
             * 是否开启删除保护
             */
            DeletionProtection?: boolean;
        }[];
        /**
         * NLB 状态：Normal-正常；Closed-欠费停服；Deleted 已删除
         */
        Status?: string;
        /**
         * 是否开启自动续费
         */
        AutoRenewEnabled?: boolean;
    }[];
}
/**
 * GetNetworkLoadBalancerPrice - 获取负载均衡价格
 */
export interface GetNetworkLoadBalancerPriceRequest {
    /**
     * 付费模式限定枚举值："Year" / "Month"/ "Dynamic"默认获取三种价格
     */
    ChargeType?: string;
    /**
     * 负载均衡实例计费方式限定枚举值："Instance" / "LCU"默认值："Instance"
     */
    PayMode?: string;
    /**
     * 购买时长按小时购买（Dynamic）时无需此参数。月付时，此参数传 0，代表了购买至月末默认 1
     */
    Quantity?: number;
}
/**
 * GetNetworkLoadBalancerPrice - 获取负载均衡价格
 */
export interface GetNetworkLoadBalancerPriceResponse {
    /**
     *
     */
    Prices: {
        /**
         * 负载均衡付费方式
         */
        ChargeType?: string;
        /**
         * 购买负载均衡的实际价格，单位“元”
         */
        Price?: number;
        /**
         * 用户折后价，单位“元”。CustomPrice=OriginalPrice*用户折扣
         */
        CustomPrice?: number;
        /**
         * 购买负载均衡的原价，单位“元”
         */
        OriginalPrice?: number;
        /**
         * 资源有效期，以Unix Timestamp表示
         */
        PurchaseValue?: number;
    }[];
}
/**
 * RemoveNLBTargets - 删除后端服务节点
 */
export interface RemoveNLBTargetsRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 监听器的ID
     */
    ListenerId: string;
    /**
     * 服务节点的标识ID。单次请求不能超过 40 个
     */
    Ids: string[];
}
/**
 * RemoveNLBTargets - 删除后端服务节点
 */
export interface RemoveNLBTargetsResponse {
}
/**
 * UpdateNLBListenerAttribute - 更新监听器属性
 */
export interface UpdateNLBListenerAttributeRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 负载均衡实例的ID
     */
    ListenerId: string;
    /**
     * 监听器的名称
     */
    Name?: string;
    /**
     * 监听器的备注信息
     */
    Remark?: string;
    /**
     * 端口范围的起始端口 限定取值：[1-65535] 默认值 1，只有全端口模式支持修改
     */
    StartPort?: number;
    /**
     * 端口范围的结束端口 限定取值：[1-65535] 取值不小于起始端口 默认值 65535，只有全端口模式支持修改
     */
    EndPort?: number;
    /**
     * 负载均衡算法 限定取值："RoundRobin"/"SourceHash"/"LeastConn"/"WeightLeastConn "/"WeightRoundRobin" 默认值 "RoundRobin"
     */
    Scheduler?: string;
    /**
     * 会话保持超时时间。单位：秒说明：限定取值：[60-900]，0 表示不开启会话保持默认值60
     */
    StickinessTimeout?: number;
    /**
     * 传递源 IP 方法。限定取值："" / "None" / "Toa"，空字符串和 None 代表关闭。
     */
    ForwardSrcIPMethod?: string;
    /**
     *
     */
    HealthCheckConfig?: {
        /**
         * 是否开启健康检查功能。暂时不支持关闭，默认 true
         */
        Enabled?: boolean;
        /**
         * 健康检查探测端口 说明： 限定取值：[1-65535]
         */
        Port?: number;
        /**
         * 健康检查方式 限定取值："Port"/"UDP"/"Ping" 默认值：“Port”
         */
        Type?: string;
        /**
         * UDP" 检查模式的请求字符串
         */
        ReqMsg?: string;
        /**
         * "UDP" 检查模式的预期响应字符串
         */
        ResMsg?: string;
    };
}
/**
 * UpdateNLBListenerAttribute - 更新监听器属性
 */
export interface UpdateNLBListenerAttributeResponse {
}
/**
 * UpdateNLBTargetsAttribute - 更新后端服务节点属性
 */
export interface UpdateNLBTargetsAttributeRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 监听器的ID
     */
    ListenerId: string;
    /**
     *
     */
    Targets?: {
        /**
         * 服务节点的ID
         */
        Id?: string;
        /**
         * 是否禁用服务节点
         */
        Enabled?: boolean;
        /**
         * 服务节点的权重。限定取值：[1-100]，默认值1；仅在加权轮询、加权最小连接数算法时有效
         */
        Weight?: number;
    }[];
}
/**
 * UpdateNLBTargetsAttribute - 更新后端服务节点属性
 */
export interface UpdateNLBTargetsAttributeResponse {
}
/**
 * UpdateNetworkLoadBalancerAttribute - 更新负载均衡实例属性
 */
export interface UpdateNetworkLoadBalancerAttributeRequest {
    /**
     * 负载均衡实例的ID
     */
    NLBId: string;
    /**
     * 负载均衡实例的名称
     */
    Name?: string;
    /**
     * 负载均衡实例所属的业务组ID
     */
    Tag?: string;
    /**
     * 负载均衡实例的备注信息
     */
    Remark?: string;
}
/**
 * UpdateNetworkLoadBalancerAttribute - 更新负载均衡实例属性
 */
export interface UpdateNetworkLoadBalancerAttributeResponse {
}
