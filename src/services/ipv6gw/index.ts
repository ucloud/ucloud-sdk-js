import Client from '../../core/client';
import Request from '../../core/request';
import { ConfigOptions } from '../../core/config';
import { CredentialOptions } from '../../core/credential';

/**
 * This client is used to call actions of **ipv6gw** service
 */
export default class Ipv6gwClient extends Client {
  constructor({
    config,
    credential,
  }: {
    config: ConfigOptions;
    credential: CredentialOptions;
  }) {
    super({ config, credential });
  }

  /**
   * AllocateIpv6InternetBandwidth - 分配ipv6公网带宽
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/allocate_ipv6_internet_bandwidth
   */
  allocateIpv6InternetBandwidth(
    request?: AllocateIpv6InternetBandwidthRequest
  ): Promise<AllocateIpv6InternetBandwidthResponse> {
    const args = {
      Action: 'AllocateIpv6InternetBandwidth',
      ...(request || {}),
    };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as AllocateIpv6InternetBandwidthResponse
    );
  }

  /**
   * CreateIpv6Gateway - 创建ipv6网关
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/create_ipv6_gateway
   */
  createIpv6Gateway(
    request?: CreateIpv6GatewayRequest
  ): Promise<CreateIpv6GatewayResponse> {
    const args = { Action: 'CreateIpv6Gateway', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as CreateIpv6GatewayResponse
    );
  }

  /**
   * DeleteIpv6Gateway - 删除ipv6网关
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/delete_ipv6_gateway
   */
  deleteIpv6Gateway(
    request?: DeleteIpv6GatewayRequest
  ): Promise<DeleteIpv6GatewayResponse> {
    const args = { Action: 'DeleteIpv6Gateway', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as DeleteIpv6GatewayResponse
    );
  }

  /**
   * DeleteIpv6InternetBandwidth - 删除ipv6公网带宽
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/delete_ipv6_internet_bandwidth
   */
  deleteIpv6InternetBandwidth(
    request?: DeleteIpv6InternetBandwidthRequest
  ): Promise<DeleteIpv6InternetBandwidthResponse> {
    const args = { Action: 'DeleteIpv6InternetBandwidth', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as DeleteIpv6InternetBandwidthResponse
    );
  }

  /**
   * DescribeIpv6GatewayAttribute - 查看指定ipv6网关详情, 该接口仅返回能开启公网带宽的ipv6信息
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/describe_ipv6_gateway_attribute
   */
  describeIpv6GatewayAttribute(
    request?: DescribeIpv6GatewayAttributeRequest
  ): Promise<DescribeIpv6GatewayAttributeResponse> {
    const args = { Action: 'DescribeIpv6GatewayAttribute', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as DescribeIpv6GatewayAttributeResponse
    );
  }

  /**
   * DescribeIpv6Gateways - ipv6网关列表
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/describe_ipv6_gateways
   */
  describeIpv6Gateways(
    request?: DescribeIpv6GatewaysRequest
  ): Promise<DescribeIpv6GatewaysResponse> {
    const args = { Action: 'DescribeIpv6Gateways', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as DescribeIpv6GatewaysResponse
    );
  }

  /**
   * ModifyIpv6InternetBandwidth - 修改ipv6公网带宽值
   *
   * See also: https://docs.ucloud.cn/api/ipv6gw-api/modify_ipv6_internet_bandwidth
   */
  modifyIpv6InternetBandwidth(
    request?: ModifyIpv6InternetBandwidthRequest
  ): Promise<ModifyIpv6InternetBandwidthResponse> {
    const args = { Action: 'ModifyIpv6InternetBandwidth', ...(request || {}) };
    return this.invoke(new Request(args)).then(
      (resp) => resp.toObject() as ModifyIpv6InternetBandwidthResponse
    );
  }
}

/**
 * AllocateIpv6InternetBandwidth - 分配ipv6公网带宽
 */
export interface AllocateIpv6InternetBandwidthRequest {
  /**
   * Ipv6地址ID
   */
  Ipv6AddressId: string;
  /**
   * 出向带宽峰值。带宽值范围[1, 2000]
   */
  Bandwidth: number;
  /**
   * 付费模式；默认值："Bandwidth"；枚举值："Bandwidth" -> 带宽计费
   */
  PayMode?: string;
  /**
   * 付费方式；默认值："Month";枚举值："Dynamic" -> 按时付费，"Month" -> 月付，"Year" ->年付，"Day" -> 天付
   */
  ChargeType?: string;
  /**
   * vpcId；与Ipv6GatewayId二选一必填
   */
  VPCId?: string;
  /**
   * ipv6网关ID；与VPCId二选一必填
   */
  Ipv6GatewayId?: string;
  /**
   * 资源名称；默认值："Ipv6InternetBandwidth"
   */
  Name?: string;
  /**
   * 业务组名称；默认值："Default"
   */
  Tag?: string;
  /**
   * 备注
   */
  Remark?: string;
  /**
   * 购买数量；默认值：1。 月付时，此参数传0，代表了购买至月末。
   */
  Quantity?: number;
}

/**
 * AllocateIpv6InternetBandwidth - 分配ipv6公网带宽
 */
export interface AllocateIpv6InternetBandwidthResponse {
  /**
   * 开通公网带宽后，对应的公网带宽实例 ID。
   */
  InternetBandwidthId: string;
  /**
   * ipv6地址
   */
  Ipv6Address?: string;
  /**
   * ipv6地址ID
   */
  Ipv6AddressId?: string;
}

/**
 * CreateIpv6Gateway - 创建ipv6网关
 */
export interface CreateIpv6GatewayRequest {
  /**
   * ipv6网关所属的VPCID
   */
  VPCId: string;
  /**
   * IPv6 网关的名称 默认值 Ipv6Gateway
   */
  Name?: string;
  /**
   * 业务组名称；默认值："Default"
   */
  Tag?: string;
  /**
   *  IPv6 网关的备注信息。
   */
  Remark?: string;
}

/**
 * CreateIpv6Gateway - 创建ipv6网关
 */
export interface CreateIpv6GatewayResponse {
  /**
   * ipv6网关ID
   */
  Ipv6GatewayId: string;
}

/**
 * DeleteIpv6Gateway - 删除ipv6网关
 */
export interface DeleteIpv6GatewayRequest {
  /**
   * ipv6网关ID
   */
  Ipv6GatewayId: string;
}

/**
 * DeleteIpv6Gateway - 删除ipv6网关
 */
export interface DeleteIpv6GatewayResponse {}

/**
 * DeleteIpv6InternetBandwidth - 删除ipv6公网带宽
 */
export interface DeleteIpv6InternetBandwidthRequest {
  /**
   * ipv6公网带宽ID；与Ipv6AddressId二选一必填
   */
  InternetBandwidthId?: string;
  /**
   * ipv6 ID；与InternetBandwidthId二选一必填
   */
  Ipv6AddressId?: string;
}

/**
 * DeleteIpv6InternetBandwidth - 删除ipv6公网带宽
 */
export interface DeleteIpv6InternetBandwidthResponse {}

/**
 * DescribeIpv6GatewayAttribute - 查看指定ipv6网关详情, 该接口仅返回能开启公网带宽的ipv6信息
 */
export interface DescribeIpv6GatewayAttributeRequest {
  /**
   * ipv6网关ID
   */
  Ipv6GatewayId: string;
  /**
   * ipv6地址绑定资源类型。传空则返回不按资源类型过滤。枚举值:"uhost" -> 云主机; "uni" -> 虚拟网卡; "alb" -> 应用型负载均衡; "nlb" -> 网络型负载均衡
   */
  ObjectType?: string;
  /**
   * 列表起始位置偏移量，默认值为0
   */
  Offset?: number;
  /**
   * 返回数据长度，默认值为20，最大值为100
   */
  Limit?: number;
}

/**
 * DescribeIpv6GatewayAttribute - 查看指定ipv6网关详情, 该接口仅返回能开启公网带宽的ipv6信息
 */
export interface DescribeIpv6GatewayAttributeResponse {
  /**
   * ipv6网关ID
   */
  Ipv6GatewayId?: string;
  /**
   * 名称
   */
  Name?: string;
  /**
   * 业务组
   */
  Tag?: string;
  /**
   * 备注
   */
  Remark?: string;
  /**
   * vpc ID
   */
  VPCId?: string;
  /**
   * 创建时间
   */
  CreateTime?: number;
  /**
   * 总数
   */
  TotalCount?: number;
  /**
   * 所有可出外网的ipv6地址信息
   */
  Ipv6AddressInfos?: {
    /**
     * ipv6地址ID
     */
    Ipv6AddressId?: string;
    /**
     * ipv6地址
     */
    Ipv6Address?: string;
    /**
     * 子网ID
     */
    SubnetId?: string;
    /**
     * 付费模式。枚举值："Bandwidth" -> 带宽计费
     */
    PayMode?: string;
    /**
     * ipv6外网带宽Id
     */
    InternetBandwidthId?: string;
    /**
     * 带宽值
     */
    Bandwidth?: number;
    /**
     * 绑定的资源ID
     */
    ObjectId?: string;
    /**
     * 绑定对象资源类型
     */
    ObjectType?: string;
    /**
     * 绑定对象名称
     */
    ObjectName?: string;
    /**
     * 线路名称。枚举值: "ChinaMobile" -> 移动; "BGP" -> BGP; "Unicom" -> 联通; "Telecom" -> 电信
     */
    OperatorName?: string;
    /**
     * 收费类型
     */
    ChargeType?: string;
    /**
     * 状态。 枚举值:"Public" -> 已开启公网带宽; "Normal" -> 未开启公网带宽
     */
    Status?: string;
    /**
     * 过期时间
     */
    ExpireTime?: number;
    /**
     * 是否过期。 枚举值: "Expired" -> 过期; "UnExpired" -> 未过期; "UnKnown" -> 未知
     */
    Expire?: string;
    /**
     * 是否自动续费。枚举值："Yes" -> 是; "No" -> 否; "UnKnown" -> 未知
     */
    AutoRenew?: string;
  }[];
}

/**
 * DescribeIpv6Gateways - ipv6网关列表
 */
export interface DescribeIpv6GatewaysRequest {
  /**
   * vpc ID
   */
  VPCId?: string;
  /**
   * ipv6网关ID列表，最大长度为20。指定Ipv6GatewayIds查询时，将忽略其他条件
   */
  Ipv6GatewayIds?: string[];
  /**
   * 列表起始位置偏移量，默认值为0
   */
  Offset?: number;
  /**
   * 返回数据长度，默认值为20，最大值为100
   */
  Limit?: number;
}

/**
 * DescribeIpv6Gateways - ipv6网关列表
 */
export interface DescribeIpv6GatewaysResponse {
  /**
   * Ipv6Gateway总数。指定Ipv6GatewayIds / VPCId时，返回数量受限
   */
  TotalCount?: number;
  /**
   * ipv6网关信息列表
   */
  Ipv6GatewayInfos?: {
    /**
     * ipv6 网关 ID
     */
    Ipv6GatewayId?: string;
    /**
     * vpc ID
     */
    VPCId?: string;
    /**
     * 名称
     */
    Name?: string;
    /**
     * 业务组
     */
    Tag?: string;
    /**
     * 备注
     */
    Remark?: string;
    /**
     * 创建时间
     */
    CreateTime?: number;
  }[];
}

/**
 * ModifyIpv6InternetBandwidth - 修改ipv6公网带宽值
 */
export interface ModifyIpv6InternetBandwidthRequest {
  /**
   * ipv6公网带宽Id；与Ipv6AddressId二选一必填
   */
  InternetBandwidthId?: string;
  /**
   * Ipv6地址 id；与InternetBandwidthId二选一必填
   */
  Ipv6AddressId?: string;
  /**
   * 要修改为的出向带宽峰值。带宽值范围[1, 2000]
   */
  Bandwidth?: number;
}

/**
 * ModifyIpv6InternetBandwidth - 修改ipv6公网带宽值
 */
export interface ModifyIpv6InternetBandwidthResponse {}
